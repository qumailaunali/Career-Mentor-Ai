import { useState, useEffect, useRef } from 'react';
import { AHMED_CAREER_PROFILE, AHMED_CAREER_RESULTS, AHMED_STARTUP_PROFILE, AHMED_STARTUP_RESULTS } from '../lib/demoData';
import DashboardPage from './DashboardPage';
import SidebarChat from '../components/SidebarChat';

const CAREER_AGENTS = [
  { key: 'orchestrator', label: 'Profile Analysis', thinking: '🔍 Analyzing your profile...' },
  { key: 'cv', label: 'CV Builder', thinking: '📄 Building your CV...' },
  { key: 'interview', label: 'Interview Prep', thinking: '💼 Preparing interview questions...' },
  { key: 'skills', label: 'Skill Gap Analysis', thinking: '📊 Analyzing skill gaps...' },
  { key: 'roadmap', label: '90-Day Roadmap', thinking: '🗺️ Creating your roadmap...' },
  { key: 'linkedin', label: 'LinkedIn Optimization', thinking: '🔗 Optimizing your profile...' },
];

const STARTUP_AGENTS = [
  { key: 'validator', label: 'Idea Validation', thinking: '💡 Validating your idea...' },
  { key: 'market', label: 'Market Research', thinking: '💰 Researching market...' },
  { key: 'financial', label: 'Financial Modeling', thinking: '📈 Building financial model...' },
  { key: 'pitch', label: 'Pitch Writing', thinking: '🎤 Writing your pitch...' },
  { key: 'roadmap', label: '12-Week Roadmap', thinking: '🚀 Creating launch roadmap...' },
];

function IntroSlide({ onNext }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 px-4 text-center">
      <div className="animate-fade-in space-y-6 max-w-2xl">
        <div className="text-6xl font-bold text-white">Ahmed Hassan</div>
        <div className="text-2xl text-purple-300">Fresh Graduate | Data Scientist Aspirant</div>
        
        <div className="space-y-4 text-left">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold mb-2">Profile</p>
            <ul className="space-y-2 text-slate-200">
              <li>📍 Karachi, Pakistan | 🎓 FAST-NUCES (BS Computer Science)</li>
              <li>💻 Skills: Python, React, Data Analysis</li>
              <li>📌 Goal: Land a Data Scientist role at a top Pakistani tech company</li>
              <li>🎯 Background: 2 internships, strong academic record</li>
            </ul>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={onNext}
            className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 text-lg font-semibold text-white hover:from-purple-600 hover:to-blue-600 transition"
          >
            Start Career Analysis →
          </button>
        </div>
      </div>
    </div>
  );
}

function AnalysisSlide({ agents, onComplete }) {
  const [completedAgents, setCompletedAgents] = useState([]);
  const [currentAgent, setCurrentAgent] = useState('orchestrator');

  useEffect(() => {
    const timeouts = [];
    agents.forEach((agent, index) => {
      const timer = setTimeout(() => {
        setCurrentAgent(agent.key);
      }, index * 800);
      timeouts.push(timer);

      const completeTimer = setTimeout(() => {
        setCompletedAgents((prev) => [...prev, agent.key]);
      }, index * 800 + 600);
      timeouts.push(completeTimer);
    });

    const finalTimer = setTimeout(() => {
      onComplete();
    }, agents.length * 800 + 500);
    timeouts.push(finalTimer);

    return () => timeouts.forEach(clearTimeout);
  }, [agents, onComplete]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white">Analyzing Ahmed's Career Profile</h2>
          <p className="mt-2 text-slate-400">Running {agents.length} specialized agents...</p>
        </div>

        <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          {agents.map((agent) => {
            const isComplete = completedAgents.includes(agent.key);
            const isCurrent = agent.key === currentAgent;
            const isPending = !isComplete && !isCurrent;

            return (
              <div key={agent.key} className="flex items-center gap-3 animate-fade-in">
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

                <div className="w-20 h-1 bg-slate-700/50 rounded-full overflow-hidden">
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

        <div className="mt-8 h-1 bg-slate-700/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${(completedAgents.length / agents.length) * 100}%` }}
          />
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          {completedAgents.length} of {agents.length} agents complete
        </p>
      </div>
    </div>
  );
}

function ResultsSlide({ results, track, onNext }) {
  const [showVerdict, setShowVerdict] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowVerdict(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const getTopFinding = () => {
    if (track === 'career') {
      return `You're ready for interviews in 60 days with focused preparation on SQL and Statistics`;
    } else {
      return `Your startup idea has 85/100 market potential - strong product-market fit for Pakistani companies`;
    }
  };

  const getTopOpportunity = () => {
    if (track === 'career') {
      return 'Learn SQL first - it will differentiate you from other candidates and is critical for data science roles';
    } else {
      return 'Be first mover - no direct competitors in Pakistan targeting this market right now';
    }
  };

  const getTopRisk = () => {
    if (track === 'career') {
      return 'Competition is high - 1000+ students graduating in your field annually. Differentiate with projects.';
    } else {
      return 'Customer acquisition - enterprise sales cycles are 3-6 months, plan accordingly.';
    }
  };

  const getNextStep = () => {
    if (track === 'career') {
      return 'Apply to 5 companies this week and schedule mock interviews for next Tuesday';
    } else {
      return 'Validate with 5 target customers immediately. Build 4-week MVP timeline.';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white">
            {track === 'career' ? 'Career Analysis Complete' : 'Startup Analysis Complete'}
          </h2>
          <p className="mt-2 text-slate-400">Ahmed's personalized summary</p>
        </div>

        {showVerdict && (
          <div className="animate-fade-in space-y-4 rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-emerald-300 font-semibold">Top Finding</p>
                <p className="text-base text-slate-100 mt-3 leading-relaxed font-medium">{getTopFinding()}</p>
              </div>

              <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-blue-300 font-semibold">Top Opportunity</p>
                <p className="text-base text-slate-100 mt-3 leading-relaxed font-medium">{getTopOpportunity()}</p>
              </div>

              <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-orange-300 font-semibold">Top Risk</p>
                <p className="text-base text-slate-100 mt-3 leading-relaxed font-medium">{getTopRisk()}</p>
              </div>

              <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl border border-purple-400/30 p-4">
                <p className="text-xs uppercase tracking-[0.1em] text-purple-300 font-semibold">Next Step</p>
                <p className="text-base text-slate-100 mt-3 leading-relaxed font-medium">{getNextStep()}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={onNext}
                className="flex-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 font-semibold text-white hover:from-purple-600 hover:to-blue-600 transition"
              >
                View All Results
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DemoPage({ onExit }) {
  const [stage, setStage] = useState('intro'); // intro, analysis, results, dashboard, startup-intro, startup-analysis, startup-results, final
  const [track, setTrack] = useState('career');
  const [results, setResults] = useState({});
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Watch how CareerAI transforms Ahmed\'s future with one comprehensive analysis.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const handleStageChange = (nextStage) => {
    setStage(nextStage);
  };

  if (stage === 'intro') {
    return <IntroSlide onNext={() => handleStageChange('analysis')} />;
  }

  if (stage === 'analysis') {
    return (
      <AnalysisSlide
        agents={CAREER_AGENTS}
        onComplete={() => {
          setResults(AHMED_CAREER_RESULTS);
          handleStageChange('results');
        }}
      />
    );
  }

  if (stage === 'results') {
    return (
      <ResultsSlide
        results={results}
        track="career"
        onNext={() => handleStageChange('dashboard')}
      />
    );
  }

  if (stage === 'dashboard') {
    return (
      <div className="min-h-screen bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Ahmed's Career Dashboard</h2>
            <div className="flex gap-3">
              <button
                onClick={() => handleStageChange('startup-intro')}
                className="rounded-full bg-purple-500/20 border border-purple-400/30 px-4 py-2 text-sm font-semibold text-purple-300 hover:bg-purple-500/30 transition"
              >
                View Startup Track
              </button>
              <button
                onClick={onExit}
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 transition"
              >
                Exit Demo
              </button>
            </div>
          </div>
          <DashboardPage
            track="career"
            loading={false}
            analysisComplete={true}
            messages={messages}
            visibleSections={['cv', 'interview_questions', 'skill_gaps', 'career_roadmap', 'linkedin_optimization']}
            results={results}
            onSendMessage={() => {}}
            isWaitingForResponse={false}
            onReset={onExit}
          />
        </div>
      </div>
    );
  }

  if (stage === 'startup-intro') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 px-4 text-center">
        <div className="animate-fade-in space-y-6 max-w-2xl">
          <div className="text-5xl font-bold text-white">Plot Twist</div>
          <div className="text-2xl text-blue-300">Ahmed's Uncle Has a Startup Idea</div>

          <div className="space-y-4 text-left">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold mb-2">The Idea</p>
              <p className="text-lg text-slate-200 mb-4">
                "AI-powered resume screening platform for Pakistani HR departments"
              </p>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>💡 Problem: HR managers waste 10+ hours/week manually screening CVs</li>
                <li>🎯 Solution: AI automatically ranks and filters candidates</li>
                <li>💰 Market: 1000+ tech companies in Pakistan need this</li>
                <li>📈 Opportunity: No direct competitors targeting Pakistan</li>
              </ul>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => handleStageChange('startup-analysis')}
              className="rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 px-8 py-3 text-lg font-semibold text-white hover:from-blue-600 hover:to-emerald-600 transition"
            >
              Validate This Startup →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'startup-analysis') {
    return (
      <AnalysisSlide
        agents={STARTUP_AGENTS}
        onComplete={() => {
          setResults(AHMED_STARTUP_RESULTS);
          handleStageChange('startup-results');
        }}
      />
    );
  }

  if (stage === 'startup-results') {
    return (
      <ResultsSlide
        results={AHMED_STARTUP_RESULTS}
        track="startup"
        onNext={() => handleStageChange('startup-dashboard')}
      />
    );
  }

  if (stage === 'startup-dashboard') {
    return (
      <div className="min-h-screen bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Startup Validation Results</h2>
            <div className="flex gap-3">
              <button
                onClick={() => handleStageChange('final')}
                className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-4 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/30 transition"
              >
                See Final Summary
              </button>
              <button
                onClick={onExit}
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 transition"
              >
                Exit Demo
              </button>
            </div>
          </div>
          <DashboardPage
            track="startup"
            loading={false}
            analysisComplete={true}
            messages={messages}
            visibleSections={['idea_validation', 'market_research', 'financial_model', 'investor_pitch', 'startup_roadmap']}
            results={AHMED_STARTUP_RESULTS}
            onSendMessage={() => {}}
            isWaitingForResponse={false}
            onReset={onExit}
          />
        </div>
      </div>
    );
  }

  if (stage === 'final') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 px-4 text-center">
        <div className="animate-fade-in space-y-6 max-w-3xl">
          <div className="text-6xl font-bold text-white">🎉 Full Analysis Complete</div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 p-8">
              <p className="text-2xl font-bold text-white mb-6">What Ahmed Got</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-white/5 rounded-2xl border border-white/10 p-4 text-left">
                  <p className="font-semibold text-sky-300">Career Track</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    <li>✅ ATS-Optimized CV (92/100 score)</li>
                    <li>✅ 3 Interview Questions</li>
                    <li>✅ Skill Gap Analysis</li>
                    <li>✅ 90-Day Roadmap</li>
                    <li>✅ LinkedIn Optimization</li>
                  </ul>
                </div>

                <div className="bg-white/5 rounded-2xl border border-white/10 p-4 text-left">
                  <p className="font-semibold text-blue-300">Startup Track</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    <li>✅ Idea Validation (85/100)</li>
                    <li>✅ Market Research</li>
                    <li>✅ Financial Model</li>
                    <li>✅ Investor Pitch</li>
                    <li>✅ 12-Week Roadmap</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8 text-lg text-slate-200">
                <span className="font-bold text-white">All from one profile.</span> No repetition. One AI mentor. Infinite possibilities.
              </p>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              onClick={onExit}
              className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 text-lg font-semibold text-white hover:from-purple-600 hover:to-blue-600 transition"
            >
              Try CareerAI Now
            </button>
            <button
              onClick={() => setStage('intro')}
              className="rounded-full border border-white/10 px-8 py-3 text-lg font-semibold text-slate-200 hover:bg-white/10 transition"
            >
              Restart Demo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
