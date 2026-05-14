/**
 * Toast Notification Component
 * Displays success, error, warning, and info messages
 */

import React, { useEffect } from 'react';

const Toast = ({ id, message, type = 'info', duration = 5000, onClose }) => {
	useEffect(() => {
		if (duration) {
			const timer = setTimeout(() => onClose(id), duration);
			return () => clearTimeout(timer);
		}
	}, [id, duration, onClose]);

	const typeStyles = {
		success: {
			bg: 'bg-emerald-50',
			border: 'border-l-4 border-emerald-500',
			text: 'text-emerald-800',
			icon: '✓',
			iconBg: 'bg-emerald-100 text-emerald-600',
		},
		error: {
			bg: 'bg-red-50',
			border: 'border-l-4 border-red-500',
			text: 'text-red-800',
			icon: '✕',
			iconBg: 'bg-red-100 text-red-600',
		},
		warning: {
			bg: 'bg-amber-50',
			border: 'border-l-4 border-amber-500',
			text: 'text-amber-800',
			icon: '⚠',
			iconBg: 'bg-amber-100 text-amber-600',
		},
		info: {
			bg: 'bg-blue-50',
			border: 'border-l-4 border-blue-500',
			text: 'text-blue-800',
			icon: 'ℹ',
			iconBg: 'bg-blue-100 text-blue-600',
		},
	};

	const style = typeStyles[type] || typeStyles.info;

	return (
		<div
			className={`animate-message-slide-in ${style.bg} ${style.border} p-4 rounded shadow-lg flex items-start gap-3 max-w-md`}
			role="alert"
			aria-live="assertive"
		>
			{/* Icon */}
			<div className={`${style.iconBg} w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm`}>
				{style.icon}
			</div>

			{/* Message */}
			<div className={`${style.text} flex-1 font-medium`}>
				{message}
			</div>

			{/* Close Button */}
			<button
				onClick={() => onClose(id)}
				className={`${style.text} hover:opacity-70 flex-shrink-0 font-bold`}
				aria-label="Close notification"
			>
				×
			</button>
		</div>
	);
};

export default Toast;
