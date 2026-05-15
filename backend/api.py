"""
CareerAI Backend API - Full Integration
Integrates all agents, RAG, memory, and OpenRouter for comprehensive AI mentorship
"""

import time
import logging
import json
from datetime import datetime
from typing import List, Dict, Any, Optional
from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
	sys.path.insert(0, str(PROJECT_ROOT))

# Load environment variables first, before other imports
from dotenv import load_dotenv
env_path = Path(__file__).parent / ".env"
load_dotenv(dotenv_path=env_path)

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from os import getenv

from backend.ai_utils import generate_text

# Import all agent modules
from backend.agents.financial_modeler import model_startup_finances
from backend.agents.idea_validator import validate_startup_idea
from backend.agents.career_roadmap import generate_career_roadmap
from backend.agents.cv_builder import build_cv
from backend.agents.market_researcher import research_market
from backend.agents.linkedin_optimizer import optimize_linkedin
from backend.agents.pitch_writer import write_investor_pitch
from backend.agents.mock_interviewer import conduct_mock_interview
from backend.agents.startup_roadmap import generate_startup_roadmap
from backend.agents.skill_gap_analyzer import analyze_skill_gaps

# Import core systems
from backend.memory_system import session
from backend.rag_system import rag

# ============================================================================
# LOGGING SETUP
# ============================================================================

logging.basicConfig(
	level=logging.INFO,
	format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
	handlers=[
		logging.FileHandler('backend/backend.log'),
		logging.StreamHandler()
	]
)
logger = logging.getLogger(__name__)

# ============================================================================
# FASTAPI APP INITIALIZATION
# ============================================================================

app = FastAPI(
	title="CareerAI API",
	description="AI Mentorship Platform for Pakistani Careers & Startups",
	version="1.0.0"
)

# ============================================================================
# MIDDLEWARE: CORS
# ============================================================================

app.add_middleware(
	CORSMiddleware,
	allow_origins=[
		"http://localhost:5173",
		"http://localhost:3000",
		"http://127.0.0.1:5173",
		"http://127.0.0.1:3000",
		"https://careermentorai.vercel.app",
		"*"
	],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

# ============================================================================
# STARTUP EVENT
# ============================================================================

@app.on_event("startup")
async def startup_event():
	"""Initialize all systems on startup"""
	logger.info("CareerAI API Starting Up...")
	
	try:
		# Load environment variables
		load_dotenv(dotenv_path=env_path)
		openrouter_api_key = getenv("OPENROUTER_API_KEY")
		if not openrouter_api_key:
			raise EnvironmentError("OPENROUTER_API_KEY not found in .env file")
		
		logger.info("Environment variables loaded")
		
		# OpenRouter client is initialized lazily inside the helper
		logger.info("OpenRouter API key detected")
		
		# Initialize SessionMemory
		logger.info("SessionMemory initialized")
		
		# Initialize RAG system
		logger.info("RAG system initialized")
		
		logger.info("CareerAI API Ready!")
		logger.info("Endpoints available: /analyze-career, /analyze-startup, /chat, /session, /health")
		
	except Exception as e:
		logger.error(f"Startup failed: {str(e)}")
		raise

# ============================================================================
# REQUEST/RESPONSE MODELS
# ============================================================================

class CareerAnalysisRequest(BaseModel):
	name: str
	skills: str
	experience_level: str
	education: str
	location: str
	target_role: str


class StartupAnalysisRequest(BaseModel):
	name: str
	startup_idea: str
	target_users: str
	budget_level: str
	location: str
	experience_level: str


class ChatRequest(BaseModel):
	message: str


class StandardResponse(BaseModel):
	success: bool
	track: Optional[str]
	data: Any
	timestamp: str
	processing_time_ms: int


# ============================================================================
# MIDDLEWARE: LOGGING & TIMING
# ============================================================================

@app.middleware("http")
async def log_requests(request: Request, call_next):
	"""Log all requests with timing information"""
	start_time = time.time()
	
	logger.info(f"{request.method} {request.url.path}")
	
	response = await call_next(request)
	
	process_time = (time.time() - start_time) * 1000
	logger.info(f"📤 {request.method} {request.url.path} - {response.status_code} ({process_time:.0f}ms)")
	
	return response

# ============================================================================
# AGENT CALL WRAPPER WITH ERROR HANDLING
# ============================================================================

def _safe_agent_call(agent_func, agent_name: str, *args, **kwargs):
	"""Safely call an agent with fallback defaults"""
	try:
		logger.info(f"Calling {agent_name} agent")
		result = agent_func(*args, **kwargs)
		logger.info(f"{agent_name} agent completed successfully")
		return result
	except Exception as e:
		logger.error(f"{agent_name} agent failed: {str(e)}", exc_info=True)
		# Return graceful fallback
		return {
			"error": f"Agent failed: {str(e)}",
			"fallback": True,
			"agent": agent_name
		}


# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def _create_response(
	success: bool,
	data: Any,
	track: Optional[str] = None,
	processing_time_ms: int = 0
) -> Dict[str, Any]:
	"""Create standardized response format"""
	return {
		"success": success,
		"track": track,
		"data": data,
		"timestamp": datetime.utcnow().isoformat() + "Z",
		"processing_time_ms": processing_time_ms,
	}


def _set_profile_and_track(profile: dict, track: str):
	"""Update session with user profile and track"""
	for field_name, value in profile.items():
		if value is not None:
			session.update_field(field_name, value)
	session.set_track(track)


def _build_career_pipeline(user_profile: dict) -> Dict[str, Any]:
	"""Run career analysis pipeline with all agents"""
	logger.info(f"Starting career pipeline for {user_profile.get('name')}")
	
	try:
		# CV Builder
		try:
			logger.info("Running CV Builder agent")
			career_market_query = f"Pakistan job market {user_profile.get('target_role')}"
			cv_context = rag.retrieve_context(career_market_query)
			cv_rag_context = "\n\n".join(cv_context)
			cv_output = _safe_agent_call(build_cv, "CV Builder", user_profile, cv_rag_context)
			session.save_career_output("cv_builder", cv_output)
		except Exception as e:
			logger.error(f"CV Builder failed: {str(e)}", exc_info=True)
			cv_output = {"error": str(e), "fallback": True}
			session.save_career_output("cv_builder", cv_output)

		# Mock Interviewer
		try:
			logger.info("Running Mock Interviewer agent")
			interview_context = rag.retrieve_context(f"Pakistan interview questions {user_profile.get('target_role')}")
			interview_rag_context = "\n\n".join(interview_context)
			interview_output = _safe_agent_call(conduct_mock_interview, "Mock Interviewer", user_profile, cv_output, interview_rag_context)
			session.save_career_output("mock_interviewer", interview_output)
		except Exception as e:
			logger.error(f"Mock Interviewer failed: {str(e)}", exc_info=True)
			interview_output = {"error": str(e), "fallback": True}
			session.save_career_output("mock_interviewer", interview_output)

		# Skill Gap Analyzer
		try:
			logger.info("Running Skill Gap Analyzer agent")
			skill_gap_context = rag.retrieve_context(f"Pakistan job requirements {user_profile.get('target_role')}")
			skill_gap_rag_context = "\n\n".join(skill_gap_context)
			skill_gap_output = _safe_agent_call(analyze_skill_gaps, "Skill Gap Analyzer", user_profile, user_profile.get("target_role"), skill_gap_rag_context)
			session.save_career_output("skill_gap_analyzer", skill_gap_output)
		except Exception as e:
			logger.error(f"Skill Gap Analyzer failed: {str(e)}", exc_info=True)
			skill_gap_output = {"error": str(e), "fallback": True}
			session.save_career_output("skill_gap_analyzer", skill_gap_output)

		# Career Roadmap
		try:
			logger.info("Running Career Roadmap agent")
			roadmap_context = rag.retrieve_context(f"Pakistan career roadmap {user_profile.get('target_role')}")
			roadmap_rag_context = "\n\n".join(roadmap_context)
			roadmap_output = _safe_agent_call(generate_career_roadmap, "Career Roadmap", user_profile, skill_gap_output, 90, roadmap_rag_context)
			session.save_career_output("career_roadmap", roadmap_output)
		except Exception as e:
			logger.error(f"Career Roadmap failed: {str(e)}", exc_info=True)
			roadmap_output = {"error": str(e), "fallback": True}
			session.save_career_output("career_roadmap", roadmap_output)

		# LinkedIn Optimizer
		try:
			logger.info("Running LinkedIn Optimizer agent")
			linkedin_context = rag.retrieve_context(f"Pakistan recruiter LinkedIn {user_profile.get('target_role')}")
			linkedin_rag_context = "\n\n".join(linkedin_context)
			linkedin_output = _safe_agent_call(optimize_linkedin, "LinkedIn Optimizer", user_profile, cv_output, linkedin_rag_context)
			session.save_career_output("linkedin_optimizer", linkedin_output)
		except Exception as e:
			logger.error(f"LinkedIn Optimizer failed: {str(e)}", exc_info=True)
			linkedin_output = {"error": str(e), "fallback": True}
			session.save_career_output("linkedin_optimizer", linkedin_output)

		# Extract next steps
		next_steps = []
		if isinstance(roadmap_output.get("weekly_roadmap"), list) and roadmap_output["weekly_roadmap"]:
			first_week = roadmap_output["weekly_roadmap"][0]
			if isinstance(first_week, dict):
				next_steps.extend(first_week.get("tasks", [])[:3])
		if not next_steps:
			next_steps = [
				f"Review the generated CV for {user_profile.get('target_role')}",
				"Practice the interview questions",
				"Start applying with the LinkedIn updates",
			]

		logger.info("Career pipeline completed successfully")

		return {
			"track": "career",
			"user_profile": user_profile,
			"cv": cv_output,
			"interview_questions": interview_output,
			"skill_gaps": skill_gap_output,
			"career_roadmap": roadmap_output,
			"linkedin_optimization": linkedin_output,
			"next_steps": next_steps,
		}

	except Exception as e:
		logger.error(f"Career pipeline error: {str(e)}", exc_info=True)
		raise


def _build_startup_pipeline(startup_profile: dict) -> Dict[str, Any]:
	"""Run startup analysis pipeline with all agents"""
	logger.info(f"Starting startup pipeline for {startup_profile.get('name')}")
	
	try:
		# Idea Validator
		try:
			logger.info("Running Idea Validator agent")
			validation_context = "\n\n".join(rag.get_pakistan_startup_context("market validation"))
			idea_validation = _safe_agent_call(validate_startup_idea, "Idea Validator", startup_profile, validation_context)
			session.save_startup_output("idea_validator", idea_validation)
		except Exception as e:
			logger.error(f"Idea Validator failed: {str(e)}", exc_info=True)
			idea_validation = {"error": str(e), "fallback": True}
			session.save_startup_output("idea_validator", idea_validation)

		# Market Researcher
		try:
			logger.info("Running Market Researcher agent")
			market_context = "\n\n".join(rag.get_pakistan_startup_context("market sizing and competitors"))
			market_research_output = _safe_agent_call(research_market, "Market Researcher", startup_profile, market_context)
			session.save_startup_output("market_researcher", market_research_output)
		except Exception as e:
			logger.error(f"Market Researcher failed: {str(e)}", exc_info=True)
			market_research_output = {"error": str(e), "fallback": True}
			session.save_startup_output("market_researcher", market_research_output)

		# Financial Modeler
		try:
			logger.info("Running Financial Modeler agent")
			financial_context = "\n\n".join(rag.get_pakistan_startup_context("startup costs and burn rate"))
			financial_model_output = _safe_agent_call(model_startup_finances, "Financial Modeler", startup_profile, market_research_output, financial_context)
			session.save_startup_output("financial_modeler", financial_model_output)
		except Exception as e:
			logger.error(f"Financial Modeler failed: {str(e)}", exc_info=True)
			financial_model_output = {"error": str(e), "fallback": True}
			session.save_startup_output("financial_modeler", financial_model_output)

		# Pitch Writer
		try:
			logger.info("Running Pitch Writer agent")
			pitch_context = "\n\n".join(rag.get_pakistan_startup_context("successful investor pitch"))
			investor_pitch_output = _safe_agent_call(write_investor_pitch, "Pitch Writer", startup_profile, financial_model_output, pitch_context)
			session.save_startup_output("pitch_writer", investor_pitch_output)
		except Exception as e:
			logger.error(f"Pitch Writer failed: {str(e)}", exc_info=True)
			investor_pitch_output = {"error": str(e), "fallback": True}
			session.save_startup_output("pitch_writer", investor_pitch_output)

		# Startup Roadmap
		try:
			logger.info("Running Startup Roadmap agent")
			roadmap_context = "\n\n".join(rag.get_pakistan_startup_context("startup execution roadmap"))
			startup_roadmap_output = _safe_agent_call(generate_startup_roadmap, "Startup Roadmap", startup_profile, financial_model_output, 12)
			session.save_startup_output("startup_roadmap", startup_roadmap_output)
		except Exception as e:
			logger.error(f"Startup Roadmap failed: {str(e)}", exc_info=True)
			startup_roadmap_output = {"error": str(e), "fallback": True}
			session.save_startup_output("startup_roadmap", startup_roadmap_output)

		# Extract next steps
		next_steps = []
		weekly_roadmap = startup_roadmap_output.get("weekly_roadmap", [])
		if isinstance(weekly_roadmap, list) and weekly_roadmap:
			first_week = weekly_roadmap[0]
			if isinstance(first_week, dict):
				next_steps.extend(first_week.get("tasks", [])[:3])
		if not next_steps:
			next_steps = [
				"Validate the idea with a small pilot",
				"Prepare the first outreach list",
				"Build the launch checklist",
			]

		logger.info("Startup pipeline completed successfully")

		return {
			"track": "startup",
			"user_profile": startup_profile,
			"idea_validation": idea_validation,
			"market_research": market_research_output,
			"financial_model": financial_model_output,
			"investor_pitch": investor_pitch_output,
			"startup_roadmap": startup_roadmap_output,
			"next_steps": next_steps,
		}

	except Exception as e:
		logger.error(f"Startup pipeline error: {str(e)}", exc_info=True)
		raise

# ============================================================================
# HEALTH CHECK ENDPOINT
# ============================================================================

@app.get("/health")
async def health_check():
	"""Health check endpoint"""
	return _create_response(
		success=True,
		data={"status": "CareerAI API is running"},
		processing_time_ms=0
	)

# ============================================================================
# MAIN ANALYSIS ENDPOINTS
# ============================================================================

@app.post("/analyze-career")
async def analyze_career(request: CareerAnalysisRequest):
	"""
	Run career track analysis pipeline
	
	Returns: CV, Interview prep, Skill gaps, 90-day roadmap, LinkedIn optimization
	"""
	start_time = time.time()
	
	try:
		logger.info(f"Career analysis requested for {request.name}")
		
		# Validate experience level
		if request.experience_level not in {"junior", "mid", "senior"}:
			logger.warning(f"Invalid experience_level: {request.experience_level}")
			raise HTTPException(
				status_code=400,
				detail="experience_level must be one of: junior, mid, senior"
			)

		# Build profile and set track
		user_profile = request.dict()
		_set_profile_and_track(user_profile, "career")

		# Run pipeline
		result = _build_career_pipeline(user_profile)
		
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=True,
			data=result,
			track="career",
			processing_time_ms=processing_time
		)

	except HTTPException:
		raise
	except Exception as e:
		logger.error(f"Career analysis error: {str(e)}", exc_info=True)
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=False,
			data={"error": str(e)},
			track="career",
			processing_time_ms=processing_time
		)


@app.post("/analyze-startup")
async def analyze_startup(request: StartupAnalysisRequest):
	"""
	Run startup track analysis pipeline
	
	Returns: Idea validation, Market research, Financial model, Pitch, 12-week roadmap
	"""
	start_time = time.time()
	
	try:
		logger.info(f"Startup analysis requested for {request.name}")
		
		# Validate budget level
		if request.budget_level not in {"low", "medium", "high"}:
			logger.warning(f"Invalid budget_level: {request.budget_level}")
			raise HTTPException(
				status_code=400,
				detail="budget_level must be one of: low, medium, high"
			)

		# Build profile and set track
		startup_profile = request.dict()
		_set_profile_and_track(startup_profile, "startup")

		# Run pipeline
		result = _build_startup_pipeline(startup_profile)
		
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=True,
			data=result,
			track="startup",
			processing_time_ms=processing_time
		)

	except HTTPException:
		raise
	except Exception as e:
		logger.error(f"Startup analysis error: {str(e)}", exc_info=True)
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=False,
			data={"error": str(e)},
			track="startup",
			processing_time_ms=processing_time
		)


@app.post("/chat")
async def chat(request: ChatRequest):
	"""
	Conversational AI mentor endpoint
	
	Context-aware responses based on user's track and profile
	"""
	start_time = time.time()
	
	try:
		user_message = request.message.strip()
		
		if not user_message:
			logger.warning("Empty message received")
			raise HTTPException(status_code=400, detail="Message cannot be empty")

		logger.info(f"Chat message received: {user_message[:50]}...")

		# Get user context
		profile = session.user_profile.get_all()
		track = session.track or "career"
		name = profile.get("name", "Friend")
		
		# Build context string
		context_parts = [
			f"User: {name}",
			f"Track: {track}",
		]
		
		if track == "career":
			target_role = profile.get("target_role", "unknown role")
			context_parts.append(f"Target Role: {target_role}")
			context_parts.append(f"Experience Level: {profile.get('experience_level', 'N/A')}")
			context_parts.append(f"Location: {profile.get('location', 'N/A')}")
		else:
			context_parts.append(f"Startup Idea: {profile.get('startup_idea', 'unknown')}")
			context_parts.append(f"Location: {profile.get('location', 'N/A')}")
			context_parts.append(f"Budget Level: {profile.get('budget_level', 'N/A')}")
		
		context_str = "\n".join(context_parts)
		
		# Mentor system prompt
		mentor_system_prompt = """You are CareerAI, a supportive and encouraging career and startup mentor. Your role is to:

1. **Be Supportive**: Celebrate wins, acknowledge challenges, and provide encouragement.
2. **Give Step-by-Step Guidance**: Break down complex concepts into manageable actionable steps.
3. **Ask Clarifying Questions**: When needed, ask questions to better understand the user's situation and provide targeted advice.
4. **Explain Concepts**: Make complex career and business concepts easy to understand.
5. **Be Context-Aware**: Use the user's track (career or startup), profile, and role to tailor your response.
6. **Mentor-Like Tone**: Be warm, approachable, and genuine. Think like a mentor who genuinely cares about the user's success.

Keep responses concise but meaningful. Focus on practical, actionable advice specific to their situation."""
		
		user_prompt = f"""User Profile:
{context_str}

User Message: {user_message}

Respond as a supportive career and startup mentor. Keep your response focused, helpful, and encouraging."""
		
		mentor_response = generate_text(mentor_system_prompt, user_prompt)
		
		logger.info(f"Chat response generated ({len(mentor_response)} chars)")
		
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=True,
			data={
				"response": mentor_response,
				"context": {
					"track": track,
					"name": name,
					"role": profile.get("target_role") if track == "career" else profile.get("startup_idea"),
				},
			},
			track=track,
			processing_time_ms=processing_time
		)

	except HTTPException:
		raise
	except Exception as e:
		logger.error(f"Chat error: {str(e)}", exc_info=True)
		processing_time = int((time.time() - start_time) * 1000)
		
		return _create_response(
			success=False,
			data={"error": str(e)},
			processing_time_ms=processing_time
		)

# ============================================================================
# HELPER ENDPOINTS
# ============================================================================

@app.get("/session")
async def get_session():
	"""
	Get current session state
	
	Returns: User profile, track, all stored outputs
	"""
	try:
		logger.info("Session data requested")
		
		profile = session.user_profile.get_all()
		career_history = session.get_career_history()
		startup_history = session.get_startup_history()
		
		session_data = {
			"user_profile": profile,
			"track": session.track,
			"career_outputs": career_history,
			"startup_outputs": startup_history,
			"timestamp": datetime.utcnow().isoformat() + "Z",
		}
		
		return _create_response(
			success=True,
			data=session_data,
			track=session.track,
			processing_time_ms=0
		)

	except Exception as e:
		logger.error(f"Session retrieval error: {str(e)}", exc_info=True)
		return _create_response(
			success=False,
			data={"error": str(e)},
			processing_time_ms=0
		)


@app.get("/download/{document_type}")
async def download_document(document_type: str):
	"""
	Download generated documents
	
	Supported: cv, roadmap, financial_model, pitch
	"""
	try:
		logger.info(f"Download requested for: {document_type}")
		
		session_data = json.loads(session.serialize())
		
		if document_type == "cv":
			cv_data = session_data.get("career_outputs", {}).get("cv_builder", {})
			filename = f"CareerAI-CV.json"
			
		elif document_type == "roadmap":
			roadmap = session_data.get("career_outputs", {}).get("career_roadmap", {})
			filename = f"CareerAI-Roadmap.json"
			
		elif document_type == "financial_model":
			financial = session_data.get("startup_outputs", {}).get("financial_modeler", {})
			filename = f"CareerAI-FinancialModel.json"
			
		elif document_type == "pitch":
			pitch = session_data.get("startup_outputs", {}).get("pitch_writer", {})
			filename = f"CareerAI-Pitch.json"
			
		else:
			logger.warning(f"Invalid document_type: {document_type}")
			raise HTTPException(status_code=400, detail=f"Unknown document type: {document_type}")
		
		logger.info(f"Document prepared: {filename}")
		
		# For now, return JSON. In production, you'd generate actual PDFs
		return {
			"success": True,
			"filename": filename,
			"data": session_data,
		}

	except HTTPException:
		raise
	except Exception as e:
		logger.error(f"Download error: {str(e)}", exc_info=True)
		return _create_response(
			success=False,
			data={"error": str(e)},
			processing_time_ms=0
		)

# ============================================================================
# ERROR HANDLERS
# ============================================================================

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
	"""Handle HTTP exceptions"""
	logger.error(f"HTTP {exc.status_code}: {exc.detail}")
	return {
		"success": False,
		"data": {"error": exc.detail},
		"timestamp": datetime.utcnow().isoformat() + "Z",
		"processing_time_ms": 0,
	}


@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
	"""Handle unexpected exceptions"""
	logger.error(f"Unhandled exception: {str(exc)}", exc_info=True)
	return {
		"success": False,
		"data": {"error": "Internal server error"},
		"timestamp": datetime.utcnow().isoformat() + "Z",
		"processing_time_ms": 0,
	}

# ============================================================================
# ROOT ENDPOINT
# ============================================================================

@app.get("/")
async def root():
	"""API root endpoint with documentation"""
	return {
		"name": "CareerAI API",
		"version": "1.0.0",
		"description": "AI Mentorship Platform for Pakistani Careers & Startups",
		"endpoints": {
			"POST /analyze-career": "Run career analysis pipeline",
			"POST /analyze-startup": "Run startup analysis pipeline",
			"POST /chat": "Chat with AI mentor",
			"GET /session": "Get current session state",
			"GET /download/{document_type}": "Download analysis results",
			"GET /health": "Health check",
		},
		"documentation": "/docs",
	}

