import json

from backend.ai_utils import generate_json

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
def conduct_mock_interview(user_profile: dict, cv_data: dict, rag_context: str = "") -> dict:
	try:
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

		result = generate_json(system_prompt, user_prompt)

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
