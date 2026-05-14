const labels = {
  career: ['Building CV', 'Preparing interview questions', 'Analyzing skill gaps', 'Drafting roadmap', 'Optimizing LinkedIn'],
  startup: ['Validating idea', 'Researching market', 'Modeling finances', 'Writing pitch', 'Drafting roadmap'],
};

export default function LoadingStates({ track }) {
  return (
    <div className="mb-4 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
      <div className="flex items-center gap-3">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-sky-300 border-t-transparent" />
        <p className="text-sm font-medium text-white">Analyzing your profile...</p>
      </div>
      <div className="mt-4 grid gap-3">
        {labels[track].map((label) => (
          <div key={label} className="rounded-2xl border border-white/5 bg-white/5 p-3">
            <div className="h-3 w-36 animate-pulse rounded-full bg-white/10" />
            <div className="mt-3 h-2 w-full animate-pulse rounded-full bg-white/5" />
            <div className="mt-2 h-2 w-3/4 animate-pulse rounded-full bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  );
}