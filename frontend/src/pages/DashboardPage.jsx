import LoadingStates from '../components/LoadingStates';
import ResultCard from '../components/ResultCard';
import SidebarChat from '../components/SidebarChat';
import AIMentorVerdict from '../components/AIMentorVerdict';

const careerOrder = ['cv', 'interview_questions', 'skill_gaps', 'career_roadmap', 'linkedin_optimization'];
const startupOrder = ['idea_validation', 'market_research', 'financial_model', 'investor_pitch', 'startup_roadmap'];

export default function DashboardPage({
  track,
  loading,
  analysisComplete,
  messages,
  visibleSections,
  results,
  onReset,
  onSendMessage,
  isWaitingForResponse,
}) {
  const order = track === 'startup' ? startupOrder : careerOrder;

  return (
    <section className="page-fade min-h-screen bg-slate-950 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-4 lg:grid-cols-[0.36fr_0.64fr]">
        <SidebarChat
          messages={messages}
          loading={loading}
          track={track}
          onReset={onReset}
          onSendMessage={onSendMessage}
          isWaitingForResponse={isWaitingForResponse}
        />

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-sky-300/80">{track} dashboard</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Your results are arriving in sequence</h2>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
            >
              Refine Profile
            </button>
          </div>

          {loading && <LoadingStates track={track} />}

          <div className="grid gap-4">
            {order.map((key) => (
              <ResultCard
                key={key}
                track={track}
                sectionKey={key}
                isVisible={visibleSections.includes(key)}
                data={results[key]}
                loading={loading}
              />
            ))}
          </div>

          {analysisComplete && (
            <>
              <div className="mt-6">
                <AIMentorVerdict results={results} track={track} />
              </div>

              <div className="mt-5 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm leading-7 text-emerald-100">
                All analysis stages are complete. Use the cards above to move from planning into execution.
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}