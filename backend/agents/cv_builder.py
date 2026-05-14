import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a professional CV writer specializing in Pakistan's job market. \n"
	"Your CV must be ATS-optimized, clean, and impressive.\n\n"
	"Use the provided job market context to ensure the CV meets Pakistani employer expectations.\n\n"
	"Return ONLY raw JSON with:\n"
	"- cv_text: full CV in markdown format\n"
	"- sections: list of sections included\n"
	"- ats_score: 1-100 (how optimized for ATS)\n"
	"- key_strengths: list of 3 highlighted strengths"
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


def build_cv(user_profile: dict, rag_context: str) -> dict:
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

		user_prompt = (
			"Create an ATS-optimized CV in markdown format using the user's profile and the provided \n"
			"Pakistani job market context. Keep the structure clean, professional, and suitable for recruiters.\n\n"
			f"User profile:\n{json.dumps(profile_payload, ensure_ascii=False)}\n\n"
			f"Job market context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT, user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"cv_text": result.get("cv_text", ""),
			"sections": result.get("sections", []),
			"ats_score": result.get("ats_score", 0),
			"key_strengths": result.get("key_strengths", []),
		}
		print("CV generated successfully.")
		return output
	except Exception as error:
		return {
			"cv_text": "",
			"sections": [],
			"ats_score": 0,
			"key_strengths": [],
			"error": str(error),
		}
