import json

from backend.ai_utils import generate_json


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
def generate_startup_roadmap(startup_data: dict, financial_model: dict, timeline_weeks: int = 12) -> dict:
	try:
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

		result = generate_json(SYSTEM_PROMPT.format(timeline_weeks=timeline_weeks), roadmap_prompt)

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
