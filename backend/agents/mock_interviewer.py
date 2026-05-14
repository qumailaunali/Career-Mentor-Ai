import json

import google.generativeai as genai

from backend.memory_system import session


SYSTEM_PROMPT = (
	"You are a senior hiring manager conducting a mock interview for {target_role} role.\n"
	"Ask 3 specific, behavioral questions relevant to this role in Pakistan.\n\n"
	"Ask ONE question at a time. Wait for user response between questions.\n\n"
	"Return ONLY raw JSON with:\n"
	"- questions: list of 3 questions\n"
	"- evaluation_criteria: what makes a good answer\n"
	"- difficulty_level: easy/medium/hard\n"
	"- key_skills_tested: list of skills being tested"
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


def conduct_mock_interview(user_profile: dict, cv_data: dict, rag_context: str = "") -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		target_role = user_profile.get("target_role", "the role")
		system_prompt = SYSTEM_PROMPT.format(target_role=target_role)

		profile_payload = {
			"name": user_profile.get("name"),
			"skills": user_profile.get("skills"),
			"experience_level": user_profile.get("experience_level"),
			"education": user_profile.get("education"),
			"location": user_profile.get("location"),
			"target_role": target_role,
		}

		user_prompt = (
			"Generate exactly 3 role-specific mock interview questions, plus evaluation guidance, \n"
			"difficulty, and key skills tested. Keep the questions behavioral and relevant to Pakistan's hiring context.\n\n"
			f"User profile:\n{json.dumps(profile_payload, ensure_ascii=False)}\n\n"
			f"CV data:\n{json.dumps(cv_data, ensure_ascii=False)}\n\n"
			f"Pakistan job market context:\n{rag_context}"
		)

		response = model.generate_content([system_prompt, user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"questions": result.get("questions", []),
			"evaluation_criteria": result.get("evaluation_criteria", ""),
			"difficulty_level": result.get("difficulty_level", "medium"),
			"key_skills_tested": result.get("key_skills_tested", []),
		}

		session.save_career_output("mock_interviewer", output)
		print("Mock interview questions prepared.")
		return output
	except Exception as error:
		output = {
			"questions": [],
			"evaluation_criteria": "",
			"difficulty_level": "medium",
			"key_skills_tested": [],
			"error": str(error),
		}
		return output
