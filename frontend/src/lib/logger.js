/**
 * CareerAI Frontend Logger
 * Centralized logging with [CareerAI] prefix and tracking
 */

class Logger {
	constructor() {
		this.logs = [];
		this.maxLogs = 500;
	}

	_formatMessage(level, message, data) {
		const timestamp = new Date().toISOString();
		const prefix = `[CareerAI] [${level}]`;
		const logEntry = {
			timestamp,
			level,
			message,
			data,
			formatted: `${prefix} ${message}`,
		};
		return logEntry;
	}

	_addLog(entry) {
		this.logs.push(entry);
		// Keep log size manageable
		if (this.logs.length > this.maxLogs) {
			this.logs = this.logs.slice(-this.maxLogs);
		}
	}

	_consoleLog(entry) {
		const { level, formatted, data } = entry;
		const logFunc = {
			info: console.log,
			debug: console.debug,
			warn: console.warn,
			error: console.error,
		}[level] || console.log;

		if (data) {
			logFunc(formatted, data);
		} else {
			logFunc(formatted);
		}
	}

	info(message, data) {
		const entry = this._formatMessage('INFO', message, data);
		this._addLog(entry);
		this._consoleLog(entry);
	}

	debug(message, data) {
		const entry = this._formatMessage('DEBUG', message, data);
		this._addLog(entry);
		this._consoleLog(entry);
	}

	warn(message, data) {
		const entry = this._formatMessage('WARN', message, data);
		this._addLog(entry);
		this._consoleLog(entry);
	}

	error(message, data) {
		const entry = this._formatMessage('ERROR', message, data);
		this._addLog(entry);
		this._consoleLog(entry);
	}

	/**
	 * Track API call with metadata
	 * @param {string} endpoint - API endpoint called
	 * @param {string} method - HTTP method
	 * @param {number} statusCode - Response status code
	 * @param {number} duration - Time in milliseconds
	 * @param {string} userId - Optional user identifier
	 */
	trackApiCall(endpoint, method, statusCode, duration, userId = 'anonymous') {
		const success = statusCode >= 200 && statusCode < 300;
		this.info(`API ${method} ${endpoint}`, {
			statusCode,
			duration: `${duration}ms`,
			userId,
			success,
		});
	}

	/**
	 * Track user action
	 * @param {string} action - Action name
	 * @param {object} details - Additional details
	 */
	trackAction(action, details = {}) {
		this.info(`Action: ${action}`, {
			...details,
			timestamp: new Date().toISOString(),
		});
	}

	/**
	 * Track error with full context
	 * @param {string} context - Where error occurred
	 * @param {Error} error - Error object
	 * @param {object} additionalData - Extra context
	 */
	trackError(context, error, additionalData = {}) {
		this.error(`${context}: ${error.message || error}`, {
			context,
			errorType: error.name,
			stack: error.stack,
			...additionalData,
		});
	}

	/**
	 * Get all logs as array
	 */
	getAllLogs() {
		return this.logs;
	}

	/**
	 * Clear logs
	 */
	clearLogs() {
		this.logs = [];
	}

	/**
	 * Export logs as JSON
	 */
	exportLogs() {
		return JSON.stringify(this.logs, null, 2);
	}

	/**
	 * Download logs as file
	 */
	downloadLogs() {
		const logsText = this.exportLogs();
		const element = document.createElement('a');
		element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(logsText));
		element.setAttribute('download', `careerAI-logs-${Date.now()}.json`);
		element.style.display = 'none';
		document.body.appendChild(element);
		element.click();
		document.body.removeChild(element);
	}
}

// Export singleton instance
export const logger = new Logger();

// Export for testing
export default Logger;
