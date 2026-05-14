import hashlib
import json
import time

from backend.ai_utils import generate_json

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
def orchestrate_user_journey(user_input: dict) -> dict:
	try:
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

		result = generate_json(SYSTEM_PROMPT, json.dumps(profile_payload))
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
