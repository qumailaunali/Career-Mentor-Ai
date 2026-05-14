/**
 * Error Boundary Component
 * Catches errors and displays fallback UI
 */

import React from 'react';
import { logger } from '../lib/logger';

class ErrorBoundary extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			error: null,
			errorInfo: null,
			errorCount: 0,
		};
	}

	static getDerivedStateFromError(error) {
		return { hasError: true };
	}

	componentDidCatch(error, errorInfo) {
		logger.trackError('React Error Boundary', error, {
			componentStack: errorInfo.componentStack,
		});

		this.setState((prevState) => ({
			error,
			errorInfo,
			errorCount: prevState.errorCount + 1,
		}));

		// Notify user
		if (window.careerAIToast) {
			window.careerAIToast.error('Oops! Something went wrong. Please try again.', 7000);
		}
	}

	handleReset = () => {
		this.setState({
			hasError: false,
			error: null,
			errorInfo: null,
		});
		logger.info('Error boundary reset');
	};

	render() {
		if (this.state.hasError) {
			const isDevelopment = process.env.NODE_ENV === 'development';

			return (
				<div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
					<div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
						{/* Error Icon */}
						<div className="text-6xl mb-4">⚠️</div>

						{/* Error Message */}
						<h1 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h1>
						<p className="text-gray-600 mb-6">
							We encountered an unexpected error. Please try refreshing the page or going back to the home screen.
						</p>

						{/* Development Error Details */}
						{isDevelopment && this.state.error && (
							<div className="bg-red-50 border border-red-200 rounded p-4 mb-6 text-left">
								<p className="text-sm font-mono text-red-800 mb-2">
									<strong>Error:</strong> {this.state.error.toString()}
								</p>
								{this.state.errorInfo && (
									<details className="text-xs text-red-700">
										<summary className="cursor-pointer font-semibold mb-2">Stack Trace</summary>
										<pre className="overflow-auto max-h-48 bg-white p-2 rounded border border-red-200">
											{this.state.errorInfo.componentStack}
										</pre>
									</details>
								)}
								<p className="text-xs text-red-600 mt-2">
									Error count: {this.state.errorCount}
								</p>
							</div>
						)}

						{/* Actions */}
						<div className="flex gap-3">
							<button
								onClick={this.handleReset}
								className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors"
							>
								Try Again
							</button>
							<button
								onClick={() => (window.location.href = '/')}
								className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded transition-colors"
							>
								Go Home
							</button>
						</div>

						{/* Fallback Info */}
						<p className="text-xs text-gray-500 mt-4">
							Error ID: {Date.now()} | {new Date().toLocaleTimeString()}
						</p>
					</div>
				</div>
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
