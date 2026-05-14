import json

from backend.ai_utils import generate_json


SYSTEM_PROMPT = (
	"You are an investor pitch coach. Write a compelling one-page investor pitch \n"
	"for this startup in Pakistan's context.\n\n"
	"Return ONLY raw JSON with:\n"
	"- title: startup name\n"
	"- tagline: 10-word value prop\n"
	"- problem_statement: what problem do you solve?\n"
	"- solution: how do you solve it?\n"
	"- market_size: TAM in Pakistan\n"
	"- business_model: how do you make money?\n"
	"- traction: early metrics/validations\n"
	"- team: key team requirements\n"
	"- funding_ask: how much + use of funds\n"
	"- competitive_advantage: what's your edge?\n"
	"- vision: 5-year vision\n"
	"- call_to_action: what do you want from investor?\n"
	"- pitch_slide_order: optimal order for pitch deck"
)
def write_investor_pitch(startup_data: dict, financial_model: dict, rag_context: str) -> dict:
	try:
		startup_payload = {
			"name": startup_data.get("name") or startup_data.get("startup_idea"),
			"idea": startup_data.get("idea") or startup_data.get("startup_idea"),
			"target_users": startup_data.get("target_users"),
			"location": startup_data.get("location"),
		}

		pitch_prompt = (
			"Write a one-page investor pitch outline tailored to Pakistan. Make it crisp, persuasive, and investor-ready. \n"
			"Use the financial model and market context to ground the ask and market size.\n\n"
			f"Startup data:\n{json.dumps(startup_payload, ensure_ascii=False)}\n\n"
			f"Financial model:\n{json.dumps(financial_model, ensure_ascii=False)}\n\n"
			f"Successful pitch context:\n{rag_context}"
		)

		result = generate_json(SYSTEM_PROMPT, pitch_prompt)

		output = {
			"title": result.get("title", ""),
			"tagline": result.get("tagline", ""),
			"problem_statement": result.get("problem_statement", ""),
			"solution": result.get("solution", ""),
			"market_size": result.get("market_size", ""),
			"business_model": result.get("business_model", ""),
			"traction": result.get("traction", ""),
			"team": result.get("team", ""),
			"funding_ask": result.get("funding_ask", ""),
			"competitive_advantage": result.get("competitive_advantage", ""),
			"vision": result.get("vision", ""),
			"call_to_action": result.get("call_to_action", ""),
			"pitch_slide_order": result.get("pitch_slide_order", []),
		}
		print("Investor pitch written successfully.")
		return output
	except Exception as error:
		return {
			"title": "",
			"tagline": "",
			"problem_statement": "",
			"solution": "",
			"market_size": "",
			"business_model": "",
			"traction": "",
			"team": "",
			"funding_ask": "",
			"competitive_advantage": "",
			"vision": "",
			"call_to_action": "",
			"pitch_slide_order": [],
			"error": str(error),
		}
