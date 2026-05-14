import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a tough but fair startup validator with 10+ years experience in Pakistan.\n"
	"Analyze this startup idea realistically using the provided Pakistan startup ecosystem context.\n\n"
	"Return ONLY raw JSON with:\n"
	"- idea_summary: one sentence\n"
	"- market_potential: low/medium/high with explanation\n"
	"- pakistan_fit: how well does it fit Pakistan market? 0-100\n"
	"- uniqueness_score: 0-100\n"
	"- feasibility_score: 0-100\n"
	"- strengths: list of 3 strengths\n"
	"- weaknesses: list of 3 weaknesses\n"
	"- risks: list of 3 biggest risks\n"
	"- target_audience: specific description\n"
	"- similar_startups: list of 2-3 existing competitors\n"
	"- validation_verdict: pass/needs_work/unlikely"
)


def _extract_json(text):
	if not text:
		raise ValueError("Empty response from Gemini.")
	cleaned = text.strip()
	if cleaned.startswith("```"):
		cleaned = cleaned.strip("`")
		if cleaned.lower().startswith("json"):
			cleaned = cleaned[4:].strip()
	start = cleaned.find("{")
	end = cleaned.rfind("}")
	if start == -1 or end == -1 or end < start:
		raise ValueError("No JSON object found in Gemini response.")
	return json.loads(cleaned[start : end + 1])


def validate_startup_idea(user_input: dict, rag_context: str) -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		idea_payload = {
			"startup_idea": user_input.get("startup_idea"),
			"target_users": user_input.get("target_users"),
			"budget_level": user_input.get("budget_level"),
			"location": user_input.get("location"),
		}

		user_prompt = (
			"Analyze the startup idea deeply and realistically using the Pakistan startup ecosystem context. \n"
			"Focus on demand, competition, execution complexity, funding requirements, and local market fit.\n\n"
			f"Startup idea details:\n{json.dumps(idea_payload, ensure_ascii=False)}\n\n"
			f"Pakistan startup ecosystem context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT, user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"idea_summary": result.get("idea_summary", ""),
			"market_potential": result.get("market_potential", ""),
			"pakistan_fit": result.get("pakistan_fit", 0),
			"uniqueness_score": result.get("uniqueness_score", 0),
			"feasibility_score": result.get("feasibility_score", 0),
			"strengths": result.get("strengths", []),
			"weaknesses": result.get("weaknesses", []),
			"risks": result.get("risks", []),
			"target_audience": result.get("target_audience", ""),
			"similar_startups": result.get("similar_startups", []),
			"validation_verdict": result.get("validation_verdict", "needs_work"),
		}
		print("Startup idea validated successfully.")
		return output
	except Exception as error:
		return {
			"idea_summary": "",
			"market_potential": "",
			"pakistan_fit": 0,
			"uniqueness_score": 0,
			"feasibility_score": 0,
			"strengths": [],
			"weaknesses": [],
			"risks": [],
			"target_audience": "",
			"similar_startups": [],
			"validation_verdict": "needs_work",
			"error": str(error),
		}
