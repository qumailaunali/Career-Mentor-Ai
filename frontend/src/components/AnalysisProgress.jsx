export default function AnalysisProgress({ currentAgent, completedAgents, careerAgents, startupAgents, track }) {
  const agents = track === 'career' ? careerAgents : startupAgents;

  return (
    <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-sky-300">Analysis Progress</h3>
        <span className="text-xs text-slate-400">{completedAgents.length} of {agents.length}</span>
      </div>

      <div className="space-y-2">
        {agents.map((agent) => {
          const isComplete = completedAgents.includes(agent.key);
          const isCurrent = agent.key === currentAgent;
          const isPending = !isComplete && !isCurrent;

          return (
            <div key={agent.key} className="flex items-center gap-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full flex-shrink-0">
                {isComplete ? (
                  <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : isCurrent ? (
                  <span className="inline-flex h-3 w-3 rounded-full bg-purple-400 animate-pulse" />
                ) : (
                  <span className="inline-flex h-3 w-3 rounded-full bg-slate-600" />
                )}
              </div>

              <div className="flex-1">
                <p className={`text-sm ${isComplete ? 'text-emerald-300' : isCurrent ? 'text-purple-300 font-medium' : 'text-slate-400'}`}>
                  {agent.label}
                </p>
                {isCurrent && (
                  <p className="text-xs text-purple-300/80 mt-0.5 animate-pulse">{agent.thinking}</p>
                )}
              </div>

              <div className="w-24 h-1 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isComplete
                      ? 'w-full bg-emerald-400'
                      : isCurrent
                      ? 'w-2/3 bg-purple-400 animate-pulse'
                      : 'w-0'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 h-1 bg-slate-700/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ease-out"
          style={{ width: `${(completedAgents.length / agents.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
