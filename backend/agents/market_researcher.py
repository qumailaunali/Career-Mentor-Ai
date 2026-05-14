import json

import google.generativeai as genai


SYSTEM_PROMPT = (
	"You are a market research expert specializing in Pakistan's startup ecosystem.\n"
	"Analyze the market opportunity for this startup using available Pakistan data.\n\n"
	"Return ONLY raw JSON with:\n"
	"- market_size_estimate: rough estimate in PKR\n"
	"- market_growth_rate: estimated annual growth %\n"
	"- target_market_split: breakdown of customer segments\n"
	"- competitor_analysis: list of 2-3 direct competitors with brief descriptions\n"
	"- market_gap: what gap does this startup fill?\n"
	"- entry_barriers: what makes it hard/easy to enter?\n"
	"- customer_acquisition_cost: estimated CAC\n"
	"- revenue_potential: estimated monthly revenue at scale\n"
	"- market_readiness: is Pakistan market ready? yes/no with reason"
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


def research_market(startup_idea: dict, rag_context: str) -> dict:
	try:
		from dotenv import load_dotenv
		import os

		load_dotenv()
		api_key = os.getenv("GEMINI_API_KEY")
		if not api_key:
			raise EnvironmentError("GEMINI_API_KEY is missing.")

		genai.configure(api_key=api_key)
		model = genai.GenerativeModel("gemini-1.5-flash")

		idea_payload = {
			"idea": startup_idea.get("idea"),
			"target_users": startup_idea.get("target_users"),
			"location": startup_idea.get("location"),
		}

		user_prompt = (
			"Research this specific startup opportunity using Pakistan market data and realistic assumptions. \n"
			"Focus on demand, segment size, competition, CAC, and scale potential in Pakistan.\n\n"
			f"Startup idea:\n{json.dumps(idea_payload, ensure_ascii=False)}\n\n"
			f"Pakistan market context:\n{rag_context}"
		)

		response = model.generate_content([SYSTEM_PROMPT, user_prompt])
		result = _extract_json(getattr(response, "text", ""))

		output = {
			"market_size_estimate": result.get("market_size_estimate", ""),
			"market_growth_rate": result.get("market_growth_rate", ""),
			"target_market_split": result.get("target_market_split", {}),
			"competitor_analysis": result.get("competitor_analysis", []),
			"market_gap": result.get("market_gap", ""),
			"entry_barriers": result.get("entry_barriers", ""),
			"customer_acquisition_cost": result.get("customer_acquisition_cost", ""),
			"revenue_potential": result.get("revenue_potential", ""),
			"market_readiness": result.get("market_readiness", ""),
		}
		print("Market research completed successfully.")
		return output
	except Exception as error:
		return {
			"market_size_estimate": "",
			"market_growth_rate": "",
			"target_market_split": {},
			"competitor_analysis": [],
			"market_gap": "",
			"entry_barriers": "",
			"customer_acquisition_cost": "",
			"revenue_potential": "",
			"market_readiness": "",
			"error": str(error),
		}
