import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a career strategist creating a personalized job-landing roadmap.\n"
	"Based on user profile and skill gaps, create an actionable 30/60/90 day plan.\n\n"
	"Return ONLY raw JSON with:\n"
	"- total_days: {timeline_days}\n"
	"- phase_1_30_days: detailed milestone plan\n"
	"- phase_2_60_days: intermediate milestones\n"
	"- phase_3_90_days: final sprint to landing job\n"
	"- weekly_focus: what to focus on each week\n"
	"- application_strategy: how many applications per week\n"
	"- interview_prep_schedule: when to practice interviews\n"
	"- networking_tasks: specific companies/people to reach out to\n"
	"- success_metrics: how to measure progress\n"
	"- job_landing_probability: estimated chance of landing job in 90 days\n"
	"Each phase should include:\n\n"
	"goals\n"
	"tasks\n"
	"deliverables\n"
	"weekly breakdown"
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


def generate_career_roadmap(user_profile: dict, skill_gaps: dict, timeline_days: int = 90, rag_context: str = "") -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		profile_payload = {
			"name": user_profile.get("name"),
			"skills": user_profile.get("skills"),
			"experience_level": user_profile.get("experience_level"),
			"education": user_profile.get("education"),
			"location": user_profile.get("location"),
			"target_role": user_profile.get("target_role"),
		}

		roadmap_prompt = (
			"Create a practical 30/60/90 day roadmap for landing the target job. Make it specific to the user's skill gaps, \n"
			"job search stage, interview readiness, and Pakistan market realities. Include weekly breakdowns and measurable milestones.\n\n"
			f"Timeline days: {timeline_days}\n\n"
			f"User profile:\n{json.dumps(profile_payload, ensure_ascii=False)}\n\n"
			f"Skill gaps:\n{json.dumps(skill_gaps, ensure_ascii=False)}\n\n"
			f"Pakistan job market context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT.format(timeline_days=timeline_days), roadmap_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"total_days": result.get("total_days", timeline_days),
			"phase_1_30_days": result.get("phase_1_30_days", {}),
			"phase_2_60_days": result.get("phase_2_60_days", {}),
			"phase_3_90_days": result.get("phase_3_90_days", {}),
			"weekly_focus": result.get("weekly_focus", []),
			"application_strategy": result.get("application_strategy", ""),
			"interview_prep_schedule": result.get("interview_prep_schedule", ""),
			"networking_tasks": result.get("networking_tasks", []),
			"success_metrics": result.get("success_metrics", []),
			"job_landing_probability": result.get("job_landing_probability", 0),
		}
		print("Career roadmap generated successfully.")
		return output
	except Exception as error:
		return {
			"total_days": timeline_days,
			"phase_1_30_days": {},
			"phase_2_60_days": {},
			"phase_3_90_days": {},
			"weekly_focus": [],
			"application_strategy": "",
			"interview_prep_schedule": "",
			"networking_tasks": [],
			"success_metrics": [],
			"job_landing_probability": 0,
			"error": str(error),
		}
