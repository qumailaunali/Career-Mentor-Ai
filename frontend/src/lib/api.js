import { logger } from './logger';

// Detect if running on Vercel (production) or localhost (development)
const isProduction = typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
const API_BASE_URL = isProduction ? '/_/backend' : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000');
const REQUEST_TIMEOUT = 5 * 60 * 1000; // 5 minutes max

/**
 * Helper function to fetch with timeout
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT) {
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(url, {
			...options,
			signal: controller.signal,
		});
		clearTimeout(timeoutId);
		return response;
	} catch (error) {
		clearTimeout(timeoutId);
		if (error.name === 'AbortError') {
			const errorMsg = `Request timeout after ${timeoutMs / 1000} seconds`;
			logger.warn(errorMsg);
			throw new Error(errorMsg);
		}
		throw error;
	}
}

/**
 * Helper function to parse error response
 */
async function parseErrorResponse(response) {
	try {
		const data = await response.json();
		if (data.data && data.data.error) {
			return data.data.error;
		}
		if (data.error) {
			return data.error;
		}
	} catch {
		// Fallback to text
	}
	try {
		const text = await response.text();
		return text || `HTTP ${response.status}`;
	} catch {
		return `HTTP Error ${response.status}`;
	}
}

/**
 * Analyze user profile (career or startup)
 */
export async function analyzeProfile(track, payload) {
	const startTime = Date.now();
	const endpoint = track === 'startup' ? '/analyze-startup' : '/analyze-career';
	const url = `${API_BASE_URL}${endpoint}`;

	logger.trackAction('Analysis started', { track, endpoint });

	try {
		const response = await fetchWithTimeout(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(payload),
		});

		const duration = Date.now() - startTime;
		logger.trackApiCall(endpoint, 'POST', response.status, duration);

		if (!response.ok) {
			const errorMsg = await parseErrorResponse(response);
			logger.error(`Analysis failed: ${errorMsg}`);

			if (window.careerAIToast) {
				window.careerAIToast.error(`Analysis failed: ${errorMsg}`, 6000);
			}

			throw new Error(errorMsg || 'Analysis request failed');
		}

		const data = await response.json();
		logger.info(`Analysis completed successfully (${duration}ms)`, { track });

		if (window.careerAIToast) {
			window.careerAIToast.success(`${track === 'startup' ? 'Startup' : 'Career'} analysis complete!`);
		}

		return data;
	} catch (error) {
		const duration = Date.now() - startTime;
		logger.trackError(`${track} analysis`, error, { duration });

		if (window.careerAIToast) {
			window.careerAIToast.error(error.message || 'Analysis failed. Please try again.');
		}

		throw error;
	}
}

/**
 * Send chat message to AI mentor
 */
export async function sendChatMessage(message) {
	const startTime = Date.now();
	const url = `${API_BASE_URL}/chat`;

	logger.trackAction('Chat message sent', { messageLength: message.length });

	try {
		const response = await fetchWithTimeout(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ message }),
		});

		const duration = Date.now() - startTime;
		logger.trackApiCall('/chat', 'POST', response.status, duration);

		if (!response.ok) {
			const errorMsg = await parseErrorResponse(response);
			logger.error(`Chat request failed: ${errorMsg}`);
			throw new Error(errorMsg || 'Chat request failed');
		}

		const data = await response.json();
		logger.info(`Chat response received (${duration}ms)`);
		return data;
	} catch (error) {
		const duration = Date.now() - startTime;
		logger.trackError('Chat message', error, { duration });

		if (window.careerAIToast) {
			window.careerAIToast.error('Failed to send message. Please try again.');
		}

		throw error;
	}
}

/**
 * Get current session state
 */
export async function getSession() {
	const startTime = Date.now();
	const url = `${API_BASE_URL}/session`;

	logger.debug('Fetching session state');

	try {
		const response = await fetchWithTimeout(url, { method: 'GET' });

		const duration = Date.now() - startTime;
		logger.trackApiCall('/session', 'GET', response.status, duration);

		if (!response.ok) {
			const errorMsg = await parseErrorResponse(response);
			logger.warn(`Failed to get session: ${errorMsg}`);
			return null;
		}

		const data = await response.json();
		logger.debug('Session state retrieved');
		return data;
	} catch (error) {
		const duration = Date.now() - startTime;
		logger.debug(`Failed to get session (${duration}ms)`);
		return null;
	}
}

/**
 * Download document
 */
export async function downloadDocument(documentType) {
	const startTime = Date.now();
	const url = `${API_BASE_URL}/download/${documentType}`;

	logger.trackAction('Document download started', { documentType });

	try {
		const response = await fetchWithTimeout(url, { method: 'GET' });

		const duration = Date.now() - startTime;
		logger.trackApiCall(`/download/${documentType}`, 'GET', response.status, duration);

		if (!response.ok) {
			const errorMsg = await parseErrorResponse(response);
			throw new Error(errorMsg || 'Download failed');
		}

		const data = await response.json();
		logger.info(`Document downloaded (${duration}ms)`, { documentType });

		if (window.careerAIToast) {
			window.careerAIToast.success(`${documentType} downloaded successfully!`);
		}

		return data;
	} catch (error) {
		const duration = Date.now() - startTime;
		logger.trackError(`Document download (${documentType})`, error, { duration });

		if (window.careerAIToast) {
			window.careerAIToast.error('Failed to download document. Please try again.');
		}

		throw error;
	}
}

/**
 * Check API health
 */
export async function checkHealth() {
	const url = `${API_BASE_URL}/health`;

	try {
		const response = await fetchWithTimeout(url, { method: 'GET' }, 5000);
		logger.debug('API health check', { status: response.status });
		return response.ok;
	} catch (error) {
		logger.warn('API health check failed', { error: error.message });
		return false;
	}
}