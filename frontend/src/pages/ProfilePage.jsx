import { useMemo, useState } from 'react';

const fieldClass = 'w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/20';

const trackCopy = {
  career: 'Share your professional background and I will build a job-landing workflow.',
  startup: 'Share your founder profile and I will validate the idea and map the launch path.',
};

export default function ProfilePage({ track, loading, error, onBack, onSubmit, onTrackChange }) {
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    experience_level: 'junior',
    education: '',
    location: '',
    goal: '',
    target_role: '',
    startup_idea: '',
    target_users: '',
    budget_level: 'medium',
  });

  const title = useMemo(
    () => (track === 'startup' ? 'Build your startup profile' : 'Build your career profile'),
    [track],
  );

  const updateField = (field, value) => setFormData((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();

    if (track === 'career') {
      onSubmit({
        name: formData.name,
        skills: formData.skills,
        experience_level: formData.experience_level,
        education: formData.education,
        location: formData.location,
        target_role: formData.goal || formData.target_role,
      });
      return;
    }

    onSubmit({
      name: formData.name,
      startup_idea: formData.startup_idea || formData.goal,
      target_users: formData.target_users,
      budget_level: formData.budget_level,
      location: formData.location,
      experience_level: formData.experience_level,
    });
  };

  return (
    <section className="page-fade min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300/80">Profile Intake</p>
            <h2 className="mt-1 text-xl font-semibold text-white">{title}</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-white/10 bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => onTrackChange('career')}
                className={`rounded-full px-4 py-2 text-sm transition ${track === 'career' ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'}`}
              >
                Career Track
              </button>
              <button
                type="button"
                onClick={() => onTrackChange('startup')}
                className={`rounded-full px-4 py-2 text-sm transition ${track === 'startup' ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'}`}
              >
                Startup Track
              </button>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
            >
              Back
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur">
            <p className="mb-6 text-sm leading-7 text-slate-300">{trackCopy[track]}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-200">Name</span>
                <input className={fieldClass} value={formData.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Areeba Khan" />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-200">Location</span>
                <input className={fieldClass} value={formData.location} onChange={(event) => updateField('location', event.target.value)} placeholder="Lahore" />
              </label>

              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-medium text-slate-200">Skills</span>
                <textarea className={`${fieldClass} min-h-28`} value={formData.skills} onChange={(event) => updateField('skills', event.target.value)} placeholder="React, Python, SQL, communication" />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-200">Experience Level</span>
                <select className={fieldClass} value={formData.experience_level} onChange={(event) => updateField('experience_level', event.target.value)}>
                  <option value="junior">Junior</option>
                  <option value="mid">Mid</option>
                  <option value="senior">Senior</option>
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-200">Education</span>
                <input className={fieldClass} value={formData.education} onChange={(event) => updateField('education', event.target.value)} placeholder="BS Computer Science, NUST" />
              </label>

              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-medium text-slate-200">Goal</span>
                <input
                  className={fieldClass}
                  value={formData.goal}
                  onChange={(event) => updateField('goal', event.target.value)}
                  placeholder={track === 'career' ? 'Landing a backend engineering role' : 'Launching a B2B SaaS for clinics'}
                />
              </label>

              {track === 'career' && (
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-medium text-slate-200">Target Role</span>
                  <input className={fieldClass} value={formData.target_role} onChange={(event) => updateField('target_role', event.target.value)} placeholder="Frontend Developer" />
                </label>
              )}

              {track === 'startup' && (
                <>
                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium text-slate-200">Startup Idea</span>
                    <textarea className={`${fieldClass} min-h-28`} value={formData.startup_idea} onChange={(event) => updateField('startup_idea', event.target.value)} placeholder="A platform that helps clinics manage appointments and follow-ups." />
                  </label>

                  <label className="space-y-2 sm:col-span-2">
                    <span className="text-sm font-medium text-slate-200">Target Users</span>
                    <input className={fieldClass} value={formData.target_users} onChange={(event) => updateField('target_users', event.target.value)} placeholder="Private clinics and small healthcare practices" />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-medium text-slate-200">Budget Level</span>
                    <select className={fieldClass} value={formData.budget_level} onChange={(event) => updateField('budget_level', event.target.value)}>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>
                </>
              )}
            </div>

            {error && <p className="mt-4 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}

            <div className="mt-6 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? 'Analyzing...' : 'Analyze Profile'}
              </button>
              <p className="text-sm text-slate-400">{loading ? 'Analyzing your profile...' : 'We will generate a tailored dashboard in one run.'}</p>
            </div>
          </form>

          <aside className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,1))] p-6">
            <h3 className="text-lg font-semibold text-white">What you get back</h3>
            <div className="mt-5 grid gap-4">
              {track === 'career' ? [
                'ATS-friendly CV tailored to your target role',
                'Mock interview questions and evaluation criteria',
                'Skill gaps, roadmap, and LinkedIn optimization',
              ] : [
                'Startup validation, market research, and competitor context',
                'Financial model with runway and revenue estimates',
                'Investor pitch and week-by-week execution roadmap',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}