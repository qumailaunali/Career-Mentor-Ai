import React from 'react';

function AnimatedCounter({ value, duration = 1000 }) {
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    let startTime;
    let animationId;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setDisplayValue(Math.floor(progress * value));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [value, duration]);

  return displayValue;
}

function getScoreColor(score) {
  if (score < 33) return 'from-red-500 to-red-600';
  if (score < 66) return 'from-yellow-500 to-yellow-600';
  return 'from-emerald-500 to-emerald-600';
}

function getScoreBgColor(score) {
  if (score < 33) return 'bg-red-500/10';
  if (score < 66) return 'bg-yellow-500/10';
  return 'bg-emerald-500/10';
}

export default function ScoreIndicator({ label, score, maxScore = 100, showAnimation = true }) {
  const percentage = (score / maxScore) * 100;
  const displayScore = showAnimation ? AnimatedCounter({ value: Math.round(score) }) : Math.round(score);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-200">{label}</label>
        <span className="text-sm font-semibold text-slate-100">{displayScore}/{maxScore}</span>
      </div>

      <div className={`h-3 rounded-full overflow-hidden ${getScoreBgColor(score)}`}>
        <div
          className={`h-full bg-gradient-to-r ${getScoreColor(score)} transition-all duration-700 ease-out`}
          style={{ width: showAnimation ? `${percentage}%` : `${percentage}%` }}
        />
      </div>
    </div>
  );
}
