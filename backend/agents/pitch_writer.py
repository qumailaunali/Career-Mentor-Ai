import json

import google.generativeai as genai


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


def write_investor_pitch(startup_data: dict, financial_model: dict, rag_context: str) -> dict:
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

		pitch_prompt = (
			"Write a one-page investor pitch outline tailored to Pakistan. Make it crisp, persuasive, and investor-ready. \n"
			"Use the financial model and market context to ground the ask and market size.\n\n"
			f"Startup data:\n{json.dumps(startup_payload, ensure_ascii=False)}\n\n"
			f"Financial model:\n{json.dumps(financial_model, ensure_ascii=False)}\n\n"
			f"Successful pitch context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT, pitch_prompt])
		result = _extract_json(getattr(response, "text", ""))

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
