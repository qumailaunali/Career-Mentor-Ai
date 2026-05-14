import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a LinkedIn optimization expert. Rewrite the user's LinkedIn profile \n"
	"to attract recruiters searching for {target_role} in Pakistan.\n\n"
	"Return ONLY raw JSON with:\n"
	"- headline: new LinkedIn headline (max 120 chars)\n"
	"- bio: new bio/about section (150-200 words, optimized for keywords)\n"
	"- keyword_optimization: list of 10 high-value keywords to include\n"
	"- endorsement_targets: top 10 skills to promote\n"
	"- content_strategy: 3 types of posts to write to attract recruiters\n"
	"- engagement_tips: how to increase visibility\n"
	"- url_customization: suggested custom URL\n"
	"- recruiter_keywords: specific keywords recruiters search for your role"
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


def optimize_linkedin(user_profile: dict, cv_data: dict, rag_context: str = "") -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		target_role = user_profile.get("target_role", "your target role")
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
			"Rewrite this LinkedIn profile for recruiter visibility in Pakistan. Make it keyword-rich, concise, \n"
			"and tailored to the target role. Use the CV data as supporting context.\n\n"
			f"User profile:\n{json.dumps(profile_payload, ensure_ascii=False)}\n\n"
			f"CV data:\n{json.dumps(cv_data, ensure_ascii=False)}\n\n"
			f"Pakistan recruiter context:\n{rag_context}"
		)

		response = model.generate_content([system_prompt, user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"headline": result.get("headline", ""),
			"bio": result.get("bio", ""),
			"keyword_optimization": result.get("keyword_optimization", []),
			"endorsement_targets": result.get("endorsement_targets", []),
			"content_strategy": result.get("content_strategy", []),
			"engagement_tips": result.get("engagement_tips", ""),
			"url_customization": result.get("url_customization", ""),
			"recruiter_keywords": result.get("recruiter_keywords", []),
		}
		print("LinkedIn profile optimized successfully.")
		return output
	except Exception as error:
		return {
			"headline": "",
			"bio": "",
			"keyword_optimization": [],
			"endorsement_targets": [],
			"content_strategy": [],
			"engagement_tips": "",
			"url_customization": "",
			"recruiter_keywords": [],
			"error": str(error),
		}
