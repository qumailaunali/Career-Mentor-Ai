import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a startup execution coach. Create a detailed week-by-week roadmap \n"
	"from idea to first paying customer in Pakistan.\n\n"
	"Return ONLY raw JSON with:\n"
	"- total_weeks: {timeline_weeks}\n"
	"- weekly_roadmap: array of {timeline_weeks} weeks with:\n"
	"  - week_number\n"
	"  - theme: one-word theme\n"
	"  - goals: list of goals\n"
	"  - tasks: specific tasks to complete\n"
	"  - deliverables: what you'll have at end of week\n"
	"  - tools_needed: tools/resources required\n"
	"  - success_criteria: how to know you won?\n"
	"  - risks: potential blockers\n"
	"  - contingency: plan if things go wrong\n"
	"- milestone_weeks: which weeks have major milestones?\n"
	"- first_customer_week: estimated week to land first paying customer\n"
	"- go_live_checklist: final checklist before launching"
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


def generate_startup_roadmap(startup_data: dict, financial_model: dict, timeline_weeks: int = 12) -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		startup_payload = {
			"name": startup_data.get("name") or startup_data.get("startup_idea"),
			"idea": startup_data.get("idea") or startup_data.get("startup_idea"),
			"target_users": startup_data.get("target_users"),
			"location": startup_data.get("location"),
		}

		roadmap_prompt = (
			"Create a practical week-by-week startup execution roadmap from idea to first paying customer in Pakistan. \n"
			"Keep it realistic, measurable, and grounded in the financial model.\n\n"
			f"Timeline weeks: {timeline_weeks}\n\n"
			f"Startup data:\n{json.dumps(startup_payload, ensure_ascii=False)}\n\n"
			f"Financial model:\n{json.dumps(financial_model, ensure_ascii=False)}"
		)

		response = model.generate_content([SYSTEM_PROMPT.format(timeline_weeks=timeline_weeks), roadmap_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"total_weeks": result.get("total_weeks", timeline_weeks),
			"weekly_roadmap": result.get("weekly_roadmap", []),
			"milestone_weeks": result.get("milestone_weeks", []),
			"first_customer_week": result.get("first_customer_week", ""),
			"go_live_checklist": result.get("go_live_checklist", []),
		}
		print("Startup roadmap generated successfully.")
		return output
	except Exception as error:
		return {
			"total_weeks": timeline_weeks,
			"weekly_roadmap": [],
			"milestone_weeks": [],
			"first_customer_week": "",
			"go_live_checklist": [],
			"error": str(error),
		}
