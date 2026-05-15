import json
import logging
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI


ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=ENV_PATH, override=False)

logger = logging.getLogger(__name__)

DEFAULT_CHAT_MODEL = os.getenv("OPENROUTER_CHAT_MODEL", "openai/gpt-4o-mini")
DEFAULT_EMBEDDING_MODEL = os.getenv("OPENROUTER_EMBEDDING_MODEL", "openai/text-embedding-3-small")


def get_openai_client() -> OpenAI:
	api_key = os.getenv("OPENROUTER_API_KEY")
	if not api_key:
		raise EnvironmentError("OPENROUTER_API_KEY is missing. Add it to backend/.env")
	return OpenAI(
		api_key=api_key,
		base_url="https://openrouter.ai/api/v1"
	)


def _strip_code_fences(text: str) -> str:
	cleaned = text.strip()
	if cleaned.startswith("```"):
		cleaned = cleaned.strip("`")
		if cleaned.lower().startswith("json"):
			cleaned = cleaned[4:].strip()
	return cleaned


def generate_json(system_prompt: str, user_prompt: str, model: str | None = None, temperature: float = 0.2) -> dict:
	client = get_openai_client()
	completion = client.chat.completions.create(
		model=model or DEFAULT_CHAT_MODEL,
		temperature=temperature,
		response_format={"type": "json_object"},
		messages=[
			{"role": "system", "content": system_prompt},
			{"role": "user", "content": user_prompt},
		],
	)
	content = completion.choices[0].message.content or ""
	cleaned = _strip_code_fences(content)
	return json.loads(cleaned)


def generate_text(system_prompt: str, user_prompt: str, model: str | None = None, temperature: float = 0.7) -> str:
	client = get_openai_client()
	completion = client.chat.completions.create(
		model=model or DEFAULT_CHAT_MODEL,
		temperature=temperature,
		messages=[
			{"role": "system", "content": system_prompt},
			{"role": "user", "content": user_prompt},
		],
	)
	content = completion.choices[0].message.content or ""
	return _strip_code_fences(content)


class OpenAIEmbeddingsAdapter:
	def __init__(self, model: str | None = None):
		self.model = model or DEFAULT_EMBEDDING_MODEL
		self.client = get_openai_client()
		logger.info(f"Embeddings adapter initialized with model: {self.model}")

	def embed_documents(self, texts):
		response = self.client.embeddings.create(model=self.model, input=list(texts))
		return [item.embedding for item in response.data]

	def embed_query(self, text):
		return self.embed_documents([text])[0]