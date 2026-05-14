import SimpleMarkdown from './SimpleMarkdown';

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function EmptyCard() {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/50 p-5 text-sm text-slate-500">
      Waiting for this result.
    </div>
  );
}

export default function ResultCard({ track, sectionKey, isVisible, data, loading }) {
  const map = {
    career: {
      cv: {
        title: 'CV Card',
        subtitle: 'ATS-optimized resume in markdown format',
      },
      interview_questions: {
        title: 'Interview Card',
        subtitle: 'Questions with evaluation guidance',
      },
      skill_gaps: {
        title: 'Skill Gaps Card',
        subtitle: 'Missing skills, priorities, and resources',
      },
      career_roadmap: {
        title: 'Roadmap Card',
        subtitle: '30/60/90 day job-landing plan',
      },
      linkedin_optimization: {
        title: 'LinkedIn Card',
        subtitle: 'Recruiter-ready profile rewrite',
      },
    },
    startup: {
      idea_validation: {
        title: 'Idea Validation Card',
        subtitle: 'Startup viability, risks, and market fit',
      },
      market_research: {
        title: 'Market Research Card',
        subtitle: 'Market size, competitors, and gaps',
      },
      financial_model: {
        title: 'Financial Model Card',
        subtitle: 'Costs, burn, runway, and revenue assumptions',
      },
      investor_pitch: {
        title: 'Pitch Card',
        subtitle: 'Investor narrative and funding ask',
      },
      startup_roadmap: {
        title: 'Roadmap Card',
        subtitle: 'Week-by-week launch execution plan',
      },
    },
  };

  const cardMeta = map[track][sectionKey];

  const normalizeQuestions = (questions) => {
    if (Array.isArray(questions)) {
      return questions;
    }

    if (questions && typeof questions === 'object') {
      return Object.values(questions);
    }

    if (typeof questions === 'string' && questions.trim()) {
      return [questions];
    }

    return [];
  };

  const renderQuestionText = (question) => {
    if (typeof question === 'string') {
      return question;
    }

    if (question && typeof question === 'object') {
      return question.question || question.text || question.value || JSON.stringify(question);
    }

    return String(question || '');
  };

  const handleDownloadCv = () => {
    if (!data?.cv_text) return;
    const blob = new Blob([data.cv_text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${track}-cv.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isVisible && !loading) {
    return <EmptyCard />;
  }

  if (!data && loading) {
    return <EmptyCard />;
  }

  return (
    <article className="page-fade rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.95),rgba(15,23,42,0.8))] p-5 shadow-lg shadow-slate-950/20 transition duration-300 hover:-translate-y-0.5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <SectionHeader title={cardMeta.title} subtitle={cardMeta.subtitle} />
        {sectionKey === 'cv' && data?.cv_text && (
          <button
            type="button"
            onClick={handleDownloadCv}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
          >
            Download CV
          </button>
        )}
      </div>
      <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
        {sectionKey === 'cv' && data?.cv_text && <SimpleMarkdown text={data.cv_text} />}

        {sectionKey === 'interview_questions' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Questions</p>
              <div className="mt-3 space-y-3">
                {normalizeQuestions(data?.questions).map((question, index) => (
                  <div key={index} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="font-medium text-white">Q{index + 1}. {renderQuestionText(question)}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Difficulty</p>
                <p className="mt-2 text-base text-white">{data?.difficulty_level || 'medium'}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Evaluation Criteria</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{data?.evaluation_criteria}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Scoring Feedback</p>
              <p className="mt-2 leading-6 text-slate-300">
                Strong answers should show clear structure, role-specific examples, measurable outcomes, and concise reasoning. Use the rubric above to self-score each response before you rehearse.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Skills Tested</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(data?.key_skills_tested || []).map((skill) => (
                  <span key={skill} className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-100">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {sectionKey === 'skill_gaps' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Current Skills</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(data?.current_skills || []).map((skill) => (
                    <span key={skill} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Priority Gaps</p>
                <div className="mt-3 space-y-2">
                  {(data?.skill_gaps || []).map((skill, index) => (
                    <div key={skill} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-400/15 text-xs text-sky-200">{index + 1}</span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Recommended Resources</p>
              <div className="mt-3 space-y-2 text-slate-300">
                {Object.entries(data?.recommended_resources || {}).map(([skill, resources]) => (
                  <div key={skill} className="rounded-xl border border-white/5 bg-white/5 p-3">
                    <p className="font-medium text-white">{skill}</p>
                    <p className="mt-1 text-sm leading-6">{Array.isArray(resources) ? resources.join(' • ') : String(resources)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {sectionKey === 'career_roadmap' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="grid gap-3 sm:grid-cols-3">
              {['phase_1_30_days', 'phase_2_60_days', 'phase_3_90_days'].map((phaseKey) => (
                <div key={phaseKey} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">{phaseKey.replaceAll('_', ' ')}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{(() => {
                    const v = data?.[phaseKey]?.goals || data?.[phaseKey]?.tasks;
                    if (v == null) return 'Roadmap details loading.';
                    if (Array.isArray(v)) return v.join(' • ');
                    if (typeof v === 'object') return JSON.stringify(v);
                    return String(v);
                  })()}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Weekly Focus</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{(() => {
                const wf = data?.weekly_focus;
                if (wf == null) return 'Pending';
                if (Array.isArray(wf)) return wf.join(' • ');
                if (typeof wf === 'object') return JSON.stringify(wf);
                return String(wf);
              })()}</p>
            </div>
          </div>
        )}

        {sectionKey === 'linkedin_optimization' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Headline</p>
              <p className="mt-2 text-base text-white">{data?.headline}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">About</p>
              <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-300">{data?.bio}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(data?.keyword_optimization || []).map((keyword) => (
                <span key={keyword} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">{keyword}</span>
              ))}
            </div>
          </div>
        )}

        {sectionKey === 'idea_validation' && (
          <div className="space-y-4 text-sm text-slate-200">
            <p className="leading-7 text-slate-300">{data?.idea_summary}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Metric label="Pakistan Fit" value={data?.pakistan_fit} />
              <Metric label="Uniqueness" value={data?.uniqueness_score} />
              <Metric label="Feasibility" value={data?.feasibility_score} />
            </div>
            <BulletedBlock title="Strengths" items={data?.strengths} />
            <BulletedBlock title="Weaknesses" items={data?.weaknesses} />
            <BulletedBlock title="Risks" items={data?.risks} />
          </div>
        )}

        {sectionKey === 'market_research' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric label="Market Size" value={data?.market_size_estimate} wide />
              <Metric label="Growth Rate" value={data?.market_growth_rate} wide />
            </div>
            <BulletedBlock title="Competitors" items={data?.competitor_analysis} />
            <p className="leading-7 text-slate-300">{data?.market_gap}</p>
          </div>
        )}

        {sectionKey === 'financial_model' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Metric label="Monthly Burn" value={data?.monthly_burn_rate} wide />
              <Metric label="Break Even" value={data?.break_even_month} wide />
              <Metric label="Funding Need" value={data?.funding_requirement} wide />
              <Metric label="Runway" value={Array.isArray(data?.cash_runway) ? data.cash_runway.join(' • ') : data?.cash_runway} wide />
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Revenue Model</p>
              <p className="mt-2 leading-7 text-slate-300">
                {typeof data?.revenue_model === 'string' ? data.revenue_model : JSON.stringify(data?.revenue_model, null, 2)}
              </p>
            </div>
          </div>
        )}

        {sectionKey === 'investor_pitch' && (
          <div className="space-y-4 text-sm text-slate-200">
            <p className="text-lg font-semibold text-white">{data?.title}</p>
            <p className="text-sky-200">{data?.tagline}</p>
            <p className="leading-7 text-slate-300">{data?.problem_statement}</p>
            <p className="leading-7 text-slate-300">{data?.solution}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric label="Market Size" value={data?.market_size} wide />
              <Metric label="Funding Ask" value={data?.funding_ask} wide />
            </div>
          </div>
        )}

        {sectionKey === 'startup_roadmap' && (
          <div className="space-y-4 text-sm text-slate-200">
            <div className="grid gap-3 sm:grid-cols-3">
              <Metric label="Weeks" value={data?.total_weeks} wide />
              <Metric label="First Customer" value={data?.first_customer_week} wide />
              <Metric label="Milestones" value={Array.isArray(data?.milestone_weeks) ? data.milestone_weeks.join(', ') : data?.milestone_weeks} wide />
            </div>
            <div className="space-y-3">
              {(data?.weekly_roadmap || []).slice(0, 4).map((week) => (
                <div key={week.week_number} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Week {week.week_number} • {week.theme}</p>
                  <p className="mt-2 text-slate-300">{Array.isArray(week.goals) ? week.goals.join(' • ') : week.goals}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function Metric({ label, value }) {
  const renderValue = (v) => {
    if (v === null || v === undefined) return 'Pending';
    if (Array.isArray(v)) return v.join(' • ');
    if (typeof v === 'object') {
      try {
        // Prefer simple formats for common shapes
        if (v.name) return v.name;
        if (v.value) return String(v.value);
        return JSON.stringify(v);
      } catch (e) {
        return String(v);
      }
    }
    return String(v);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">{label}</p>
      <p className="mt-2 text-sm leading-6 text-white">{renderValue(value)}</p>
    </div>
  );
}

function BulletedBlock({ title, items }) {
  if (!items || !items.length) return null;
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">{title}</p>
      <ul className="mt-3 space-y-2 text-slate-300">
        {items.map((item, idx) => {
          const isObj = item && typeof item === 'object';
          const key = isObj ? (item.id || item.name || `item-${idx}`) : String(item);
          const label = isObj ? (item.name || item.title || JSON.stringify(item)) : String(item);
          const description = isObj && item.description ? item.description : null;

          return (
            <li key={key} className="flex gap-2 flex-col">
              <div className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                <span className="font-medium text-white">{label}</span>
              </div>
              {description && (
                <div className="ml-5 mt-1 text-sm text-slate-300">{description}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}