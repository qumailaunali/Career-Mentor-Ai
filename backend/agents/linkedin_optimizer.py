import json

from backend.ai_utils import generate_json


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
def optimize_linkedin(user_profile: dict, cv_data: dict, rag_context: str = "") -> dict:
	try:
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

		result = generate_json(system_prompt, user_prompt)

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
