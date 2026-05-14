import React from 'react';

export default function AIMentorVerdict({ results, track }) {
  const [verdict, setVerdict] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Generate verdict from results
    let topFinding = '';
    let opportunity = '';
    let risk = '';
    let nextStep = '';

    if (track === 'career') {
      const roadmap = results?.career_roadmap;
      const skillGaps = results?.skill_gaps;
      const interview = results?.interview_questions;

      topFinding = roadmap?.['30_day_focus']
        ? `Focus on ${roadmap['30_day_focus']} in your first month`
        : 'Start building your application strategy immediately';

      opportunity = skillGaps?.['priority_skills']?.[0]
        ? `Mastering ${skillGaps['priority_skills'][0]} could set you apart from other candidates`
        : 'Your diverse skill set gives you multiple career paths';

      risk = interview?.['difficulty_level'] === 'high'
        ? 'Technical interviews may be your biggest challenge—practice is critical'
        : 'Behavioral consistency and storytelling will be key to your success';

      nextStep = 'Start reaching out to 5 people in your target role for informational interviews';
    } else {
      const idea = results?.idea_validation;
      const market = results?.market_research;
      const financial = results?.financial_model;

      topFinding = idea?.['validation_verdict'] === 'pass'
        ? '✨ Your idea has strong market potential and is worth pursuing'
        : '🔄 Refine your idea based on market feedback before scaling';

      opportunity = market?.['market_gap']
        ? `The market gap you've identified could be worth ${market['market_gap']}`
        : 'First-mover advantage in your niche is significant';

      risk = financial?.['break_even_month']
        ? `You need to reach break-even by month ${financial['break_even_month']} to stay on track`
        : 'Cash runway is your biggest constraint—manage burn rate carefully';

      nextStep = 'Validate your MVP with 10 potential customers this week';
    }

    setVerdict({
      topFinding,
      opportunity,
      risk,
      nextStep,
    });

    setLoading(false);
  }, [results, track]);

  if (loading) {
    return (
      <div className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="h-6 bg-slate-600/50 rounded w-48 mb-4" />
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-4 bg-slate-600/30 rounded w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!verdict) return null;

  return (
    <div className="animate-card-reveal rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-6 backdrop-blur shadow-xl">
      <div className="flex items-start gap-3 mb-5">
        <div className="text-2xl">🎯</div>
        <div>
          <h3 className="text-lg font-bold text-white">AI Mentor Verdict</h3>
          <p className="text-xs text-slate-400 mt-0.5">Your personalized analysis summary</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
          <p className="text-xs uppercase tracking-[0.1em] text-emerald-300 font-semibold">Top Finding</p>
          <p className="text-sm text-slate-100 mt-2 leading-relaxed">{verdict.topFinding}</p>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
          <p className="text-xs uppercase tracking-[0.1em] text-blue-300 font-semibold">Biggest Opportunity</p>
          <p className="text-sm text-slate-100 mt-2 leading-relaxed">{verdict.opportunity}</p>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
          <p className="text-xs uppercase tracking-[0.1em] text-orange-300 font-semibold">Biggest Risk</p>
          <p className="text-sm text-slate-100 mt-2 leading-relaxed">{verdict.risk}</p>
        </div>

        <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl border border-purple-400/30 p-4">
          <p className="text-xs uppercase tracking-[0.1em] text-purple-300 font-semibold">What You Should Do Next</p>
          <p className="text-sm text-slate-100 mt-2 leading-relaxed font-medium">{verdict.nextStep}</p>
        </div>
      </div>
    </div>
  );
}
