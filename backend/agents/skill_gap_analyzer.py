import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a career development coach specializing in Pakistan's tech job market.\n"
	"Compare the user's current skills against {target_role} requirements.\n\n"
	"Return ONLY raw JSON with:\n"
	"- current_skills: list of user's existing skills\n"
	"- required_skills: list of skills needed for target role\n"
	"- skill_gaps: list of 5 most important missing skills\n"
	"- proficiency_analysis: for each gap skill, current level vs required level\n"
	"- recommended_resources: free learning resources for each gap (YouTube, courses, etc)\n"
	"- learning_timeline: estimated weeks to learn each skill\n"
	"- practice_projects: specific projects to build each skill\n"
	"- priority_order: which skills to learn first"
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


def analyze_skill_gaps(user_profile: dict, target_role: str, rag_context: str = "") -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		current_skills = user_profile.get("skills") or []
		if isinstance(current_skills, str):
			current_skills = [skill.strip() for skill in current_skills.split(",") if skill.strip()]

		profile_payload = {
			"name": user_profile.get("name"),
			"skills": current_skills,
			"experience_level": user_profile.get("experience_level"),
			"education": user_profile.get("education"),
			"location": user_profile.get("location"),
			"target_role": target_role,
		}

		user_prompt = (
			"Compare the user's current skills with the requirements for the target role in Pakistan. \n"
			"Identify the biggest gaps, resources, timelines, and practice projects with a practical learning plan.\n\n"
			f"User profile:\n{json.dumps(profile_payload, ensure_ascii=False)}\n\n"
			f"Pakistan job requirements context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT.format(target_role=target_role), user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"current_skills": result.get("current_skills", current_skills),
			"required_skills": result.get("required_skills", []),
			"skill_gaps": result.get("skill_gaps", []),
			"proficiency_analysis": result.get("proficiency_analysis", {}),
			"recommended_resources": result.get("recommended_resources", {}),
			"learning_timeline": result.get("learning_timeline", {}),
			"practice_projects": result.get("practice_projects", {}),
			"priority_order": result.get("priority_order", []),
		}
		print("Skill gaps analyzed successfully.")
		return output
	except Exception as error:
		return {
			"current_skills": current_skills if 'current_skills' in locals() else [],
			"required_skills": [],
			"skill_gaps": [],
			"proficiency_analysis": {},
			"recommended_resources": {},
			"learning_timeline": {},
			"practice_projects": {},
			"priority_order": [],
			"error": str(error),
		}
