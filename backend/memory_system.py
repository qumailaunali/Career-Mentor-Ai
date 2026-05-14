import json


class UserProfile:
	def __init__(self):
		self.name = None
		self.skills = None
		self.experience_level = None
		self.education = None
		self.location = None
		self.goal = None
		self.target_role = None
		self.startup_idea = None
		self.target_users = None
		self.budget_level = None
		self.budget = None

	def update_field(self, field_name, value):
		if not hasattr(self, field_name):
			raise AttributeError(f"Unknown field: {field_name}")
		setattr(self, field_name, value)

	def get_all(self):
		return {
			"name": self.name,
			"skills": self.skills,
			"experience_level": self.experience_level,
			"education": self.education,
			"location": self.location,
			"goal": self.goal,
			"target_role": self.target_role,
			"startup_idea": self.startup_idea,
			"target_users": self.target_users,
			"budget_level": self.budget_level,
			"budget": self.budget,
		}


class SessionMemory:
	def __init__(self):
		self.user_profile = UserProfile()
		self.career_outputs = {}
		self.startup_outputs = {}
		self.track = None

	def update_field(self, field_name, value):
		self.user_profile.update_field(field_name, value)

	def set_track(self, track):
		self.track = track

	def save_career_output(self, agent_name, output_json):
		self.career_outputs[agent_name] = output_json

	def save_startup_output(self, agent_name, output_json):
		self.startup_outputs[agent_name] = output_json

	def get_career_history(self):
		return self.career_outputs

	def get_startup_history(self):
		return self.startup_outputs

	def serialize(self):
		payload = {
			"track": self.track,
			"user_profile": self.user_profile.get_all(),
			"career_outputs": self.career_outputs,
			"startup_outputs": self.startup_outputs,
		}
		return json.dumps(payload)


session = SessionMemory()

print("User memory system initialized.")
