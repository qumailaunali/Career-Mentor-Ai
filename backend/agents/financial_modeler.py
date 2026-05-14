import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a startup finance advisor with Pakistan market expertise.\n"
	"Create realistic financial projections for this startup based on Pakistan cost structures.\n\n"
	"Return ONLY raw JSON with:\n"
	"- startup_costs_breakdown: detailed cost breakdown (months 1-3)\n"
	"- monthly_burn_rate: estimated monthly expenses\n"
	"- revenue_model: how the startup makes money\n"
	"- revenue_projections: month 1-12 projections (conservative estimate)\n"
	"- break_even_month: when does the startup break even?\n"
	"- unit_economics: cost per customer, lifetime value, margin\n"
	"- funding_requirement: how much capital needed?\n"
	"- cash_runway: months of runway at different burn rates\n"
	"- profitability_timeline: when becomes profitable?\n"
	"- key_assumptions: list of assumptions made in the model"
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


def model_startup_finances(startup_idea: dict, market_research: dict, rag_context: str) -> dict:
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
			"idea": startup_idea.get("idea") or startup_idea.get("startup_idea"),
			"target_users": startup_idea.get("target_users"),
			"location": startup_idea.get("location"),
			"budget_level": startup_idea.get("budget_level"),
		}

		financial_prompt = (
			"Create realistic financial projections for this startup using Pakistan cost structures. \n"
			"Be conservative and practical. Include startup costs, burn rate, revenue model, runway, and assumptions.\n\n"
			f"Startup idea:\n{json.dumps(startup_payload, ensure_ascii=False)}\n\n"
			f"Market research:\n{json.dumps(market_research, ensure_ascii=False)}\n\n"
			f"Pakistan startup cost context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT, financial_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"startup_costs_breakdown": result.get("startup_costs_breakdown", {}),
			"monthly_burn_rate": result.get("monthly_burn_rate", 0),
			"revenue_model": result.get("revenue_model", ""),
			"revenue_projections": result.get("revenue_projections", {}),
			"break_even_month": result.get("break_even_month", ""),
			"unit_economics": result.get("unit_economics", {}),
			"funding_requirement": result.get("funding_requirement", ""),
			"cash_runway": result.get("cash_runway", {}),
			"profitability_timeline": result.get("profitability_timeline", ""),
			"key_assumptions": result.get("key_assumptions", []),
		}
		print("Financial model generated successfully.")
		return output
	except Exception as error:
		return {
			"startup_costs_breakdown": {},
			"monthly_burn_rate": 0,
			"revenue_model": "",
			"revenue_projections": {},
			"break_even_month": "",
			"unit_economics": {},
			"funding_requirement": "",
			"cash_runway": {},
			"profitability_timeline": "",
			"key_assumptions": [],
			"error": str(error),
		}
