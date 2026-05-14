import json
import logging
from pathlib import Path
from functools import lru_cache

from dotenv import load_dotenv
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_core.documents import Document
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings


load_dotenv()
logger = logging.getLogger(__name__)


class CareerAIRAG:
	def __init__(self, persist_directory="backend/chroma_db", embeddings=None):
		self.base_path = Path(__file__).resolve().parent
		self.knowledge_base_path = self.base_path / "knowledge_base"
		persist_path = Path(persist_directory)
		if not persist_path.is_absolute():
			persist_path = (self.base_path / persist_path).resolve()
		self.persist_directory = str(persist_path)
		self.embeddings = embeddings or GoogleGenerativeAIEmbeddings(model="models/embedding-001")
		self.text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
		self.vector_store = None
		self._context_cache = {}  # Cache for retrieved contexts

		try:
			documents = self.load_knowledge_base()
			if documents:
				chunks = self.split_documents(documents)
				self.vector_store = self.create_vector_store(chunks)
				logger.info("✅ Vector store initialized with %d documents", len(documents))
			else:
				logger.warning("⚠️ No knowledge base documents found - RAG will use Gemini fallback")
		except Exception as e:
			logger.error("❌ Error initializing RAG system: %s", str(e))
			self.vector_store = None

	def load_knowledge_base(self):
		documents = []
		if not self.knowledge_base_path.exists():
			logger.warning("⚠️ Knowledge base path does not exist: %s", self.knowledge_base_path)
			return documents

		try:
			for file_path in self.knowledge_base_path.rglob("*"):
				if not file_path.is_file() or file_path.suffix.lower() not in {".txt", ".md", ".json"}:
					continue
				try:
					content = file_path.read_text(encoding="utf-8").strip()
					if not content:
						continue
					if file_path.suffix.lower() == ".json":
						try:
							parsed = json.loads(content)
							page_content = json.dumps(parsed, ensure_ascii=False, indent=2)
						except json.JSONDecodeError as e:
							logger.warning("⚠️ Failed to parse JSON in %s: %s", file_path, str(e))
							page_content = content
					else:
						page_content = content
					documents.append(
						Document(
							page_content=page_content,
							metadata={"source": str(file_path.relative_to(self.base_path))},
						)
					)
				except Exception as e:
					logger.error("❌ Error loading document %s: %s", file_path, str(e))
					continue

			logger.info("✅ Loaded %d documents from knowledge base", len(documents))
			return documents
		except Exception as e:
			logger.error("❌ Error loading knowledge base: %s", str(e))
			return []

	def split_documents(self, documents):
		try:
			chunks = self.text_splitter.split_documents(documents)
			logger.info("✅ Split %d documents into %d chunks", len(documents), len(chunks))
			return chunks
		except Exception as e:
			logger.error("❌ Error splitting documents: %s", str(e))
			return []

	def create_vector_store(self, documents):
		try:
			vector_store = Chroma.from_documents(
				documents=documents,
				embedding=self.embeddings,
				persist_directory=self.persist_directory,
			)
			logger.info("✅ Vector store created with %d documents", len(documents))
			return vector_store
		except Exception as e:
			logger.error("❌ Error creating vector store: %s", str(e))
			return None

	def retrieve_context(self, query: str, k: int = 4):
		"""Retrieve context with caching and fallback to Gemini knowledge"""
		try:
			# Check cache first
			cache_key = f"{query}:{k}"
			if cache_key in self._context_cache:
				logger.debug("📦 Cache hit for query: %s", query[:50])
				return self._context_cache[cache_key]

			# Try vector store retrieval
			if self.vector_store is None:
				logger.warning("⚠️ Vector store not available, using Gemini fallback")
				return self._gemini_knowledge_fallback(query)

			try:
				documents = self.vector_store.similarity_search(query, k=k)
				results = [document.page_content for document in documents]
				
				# Cache the result
				self._context_cache[cache_key] = results
				logger.debug("✅ Retrieved %d context chunks for query: %s", len(results), query[:50])
				return results
			except Exception as e:
				logger.warning("⚠️ Vector store search failed: %s, using Gemini fallback", str(e))
				return self._gemini_knowledge_fallback(query)

		except Exception as e:
			logger.error("❌ Error retrieving context: %s", str(e))
			return []

	def _gemini_knowledge_fallback(self, query: str):
		"""Fallback to use Gemini's knowledge when RAG unavailable"""
		logger.info("🔄 Using Gemini knowledge fallback for: %s", query[:50])
		return [f"[Fallback] Using Gemini AI knowledge for: {query}"]

	def get_pakistan_startup_context(self, query: str, k: int = 4):
		try:
			startup_query = f"Pakistan startup ecosystem {query}"
			return self.retrieve_context(startup_query, k=k)
		except Exception as e:
			logger.error("❌ Error getting Pakistan startup context: %s", str(e))
			return []

	def generate_rag_response(self, query: str):
		"""Generate response using RAG + Gemini fallback"""
		try:
			from dotenv import load_dotenv
			import os

			load_dotenv()
			api_key = os.getenv("GEMINI_API_KEY")
			if not api_key:
				logger.error("❌ GEMINI_API_KEY is missing")
				raise EnvironmentError("GEMINI_API_KEY is missing.")

			context_chunks = self.retrieve_context(query)
			context_text = "\n\n".join(context_chunks) if context_chunks else "No specific knowledge base found, using general knowledge."
			prompt = (
				"You are CareerAI, an intelligent mentor for Pakistani careers and startups.\n"
				"Use the retrieved knowledge provided to generate practical, realistic advice.\n"
				"If sources don't have enough info, say so instead of hallucinating.\n\n"
				f"Retrieved context:\n{context_text}\n\n"
				f"User query:\n{query}"
			)

			model = ChatGoogleGenerativeAI(model="gemini-1.5-flash", google_api_key=api_key)
			response = model.invoke(prompt)
			logger.info("✅ RAG response generated successfully")
			return response.content if hasattr(response, "content") else str(response)
		except Exception as e:
			logger.error("❌ Error generating RAG response: %s", str(e))
			raise


rag = CareerAIRAG()
