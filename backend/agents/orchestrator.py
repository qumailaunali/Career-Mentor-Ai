import hashlib
import json
import time

import google.generativeai as genai

from backend.memory_system import session


SYSTEM_PROMPT = (
	"You are CareerAI's Master Orchestrator. Your job is to read a user's profile and goal, \n"
	"then decide: Are they looking for a JOB or are they building a STARTUP?\n\n"
	"Return ONLY raw JSON with:\n"
	"- track: \"career\" or \"startup\"\n"
	"- confidence: 0-100\n"
	"- reason: brief explanation\n"
	"- next_steps: what to do next\n\n"
	"Be confident. If unclear, make your best judgment."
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


def orchestrate_user_journey(user_input: dict) -> dict:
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
			"name": user_input.get("name"),
			"skills": user_input.get("skills"),
			"experience_level": user_input.get("experience_level"),
			"education": user_input.get("education"),
			"location": user_input.get("location"),
			"goal": user_input.get("goal"),
		}

		for field_name, value in profile_payload.items():
			if value is not None:
				session.update_field(field_name, value)

		response = model.generate_content(
			[
				SYSTEM_PROMPT,
				json.dumps(profile_payload),
			]
		)
		result = _extract_json(getattr(response, "text", ""))
		track = str(result.get("track", "career")).strip().lower()
		if track not in {"career", "startup"}:
			track = "career"
		confidence = result.get("confidence", 0)
		reason = result.get("reason", "")
		next_steps = result.get("next_steps", "")
		session_id_source = f"{user_input.get('name', '')}:{time.time()}"
		session_id = hashlib.sha256(session_id_source.encode("utf-8")).hexdigest()

		output = {
			"track": track,
			"confidence": confidence,
			"reason": reason,
			"next_steps": next_steps,
			"session_id": session_id,
		}
		session.set_track(track)
		print(f"User routed to {track} track with {confidence}% confidence.")
		return output
	except Exception as error:
		track = "career"
		confidence = 0
		reason = str(error)
		session_id_source = f"{user_input.get('name', '')}:{time.time()}"
		session_id = hashlib.sha256(session_id_source.encode("utf-8")).hexdigest()
		output = {
			"track": track,
			"confidence": confidence,
			"reason": reason,
			"next_steps": [],
			"session_id": session_id,
		}
		session.set_track(track)
		print(f"User routed to {track} track with {confidence}% confidence.")
		return output
