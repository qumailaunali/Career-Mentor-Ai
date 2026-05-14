const featureList = [
  {
    title: 'Pakistan-ready career guidance',
    description: 'Practical CV, interview, and LinkedIn support tuned for local hiring expectations.',
  },
  {
    title: 'Startup validation and planning',
    description: 'Validate your idea, size the market, and map the first 12 weeks of execution.',
  },
  {
    title: 'Guided next steps',
    description: 'Every run ends with a clear action list so momentum never stalls after analysis.',
  },
];

export default function LandingPage({ onStart, onDemo }) {
  return (
    <section className="page-fade relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.85),_rgba(2,6,23,1))]">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.08),transparent_40%,rgba(14,165,233,0.08))]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-10 lg:px-10">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">CareerAI</p>
            <h1 className="mt-2 text-2xl font-semibold text-white">Mentorship that feels like an operator, not a chatbot.</h1>
          </div>
          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={onDemo}
              className="rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-300 transition hover:bg-sky-400/20"
            >
              Watch Demo
            </button>
            <button
              type="button"
              onClick={() => onStart('career')}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Start Mentorship
            </button>
          </div>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-200">
              Built for Pakistani careers and startups
            </span>
            <h2 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Start mentorship that turns your profile into a plan.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              CareerAI analyzes your background, job market fit, startup idea quality, and execution path, then returns a practical, structured roadmap you can act on immediately.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onStart('career')}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Start Mentorship
              </button>
              <button
                type="button"
                onClick={() => onStart('startup')}
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Startup Track
              </button>
              <button
                type="button"
                onClick={onDemo}
                className="rounded-full border border-sky-400/30 bg-sky-400/10 px-6 py-3 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/20"
              >
                📺 Watch 3-min Demo
              </button>
            </div>
          </div>

          <div className="grid gap-4">
            {featureList.map((feature) => (
              <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}