/**
 * Toast Container Component
 * Manages and displays multiple toast notifications
 */

import React, { useState, useCallback } from 'react';
import Toast from './Toast';

const ToastContainer = () => {
	const [toasts, setToasts] = useState([]);

	const addToast = useCallback((message, type = 'info', duration = 5000) => {
		const id = Date.now() + Math.random();
		setToasts((prev) => [...prev, { id, message, type, duration }]);
		return id;
	}, []);

	const removeToast = useCallback((id) => {
		setToasts((prev) => prev.filter((toast) => toast.id !== id));
	}, []);

	// Expose methods globally for use anywhere in the app
	React.useEffect(() => {
		window.careerAIToast = {
			success: (message, duration) => addToast(message, 'success', duration),
			error: (message, duration) => addToast(message, 'error', duration),
			warning: (message, duration) => addToast(message, 'warning', duration),
			info: (message, duration) => addToast(message, 'info', duration),
		};
	}, [addToast]);

	return (
		<div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
			{toasts.map((toast) => (
				<Toast
					key={toast.id}
					id={toast.id}
					message={toast.message}
					type={toast.type}
					duration={toast.duration}
					onClose={removeToast}
				/>
			))}
		</div>
	);
};

export default ToastContainer;
