import { useEffect, useRef, useState } from 'react';

import DashboardPage from './pages/DashboardPage';
import DemoPage from './pages/DemoPage';
import LandingPage from './pages/LandingPage';
import ProfilePage from './pages/ProfilePage';
import ErrorBoundary from './components/ErrorBoundary';
import ToastContainer from './components/ToastContainer';
import { analyzeProfile, sendChatMessage } from './lib/api';
import { logger } from './lib/logger';

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'CareerAI is ready. Choose a track, share your profile, and I will build a tailored plan for you.',
  },
];

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [track, setTrack] = useState('career');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [chatMessages, setChatMessages] = useState(INITIAL_MESSAGES);
  const [results, setResults] = useState({});
  const [visibleSections, setVisibleSections] = useState([]);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [isWaitingForChatResponse, setIsWaitingForChatResponse] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const resetAnalysisState = () => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
    setResults({});
    setVisibleSections([]);
    setAnalysisComplete(false);
    setError('');
  };

  const startFromLanding = (selectedTrack) => {
    setTrack(selectedTrack);
    resetAnalysisState();
    setScreen('profile');
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    
    logger.trackAction('Analysis submit', { track, formData });
    
    setChatMessages((current) => [
      ...current,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        text: track === 'career'
          ? `I want a career plan for ${formData.target_role} in ${formData.location}.`
          : `I want to validate a startup idea for ${formData.location}.`,
      },
      {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: 'Analyzing your profile, retrieving context, and preparing your roadmap now.',
      },
    ]);

    try {
      const payload = { ...formData };
      const response = await analyzeProfile(track, payload);
      setScreen('dashboard');
      setResults({});
      setVisibleSections([]);

      const sections = track === 'career'
        ? [
            { key: 'cv', label: 'CV', data: response.data.cv },
            { key: 'interview_questions', label: 'Interview Questions', data: response.data.interview_questions },
            { key: 'skill_gaps', label: 'Skill Gaps', data: response.data.skill_gaps },
            { key: 'career_roadmap', label: 'Roadmap', data: response.data.career_roadmap },
            { key: 'linkedin_optimization', label: 'LinkedIn', data: response.data.linkedin_optimization },
          ]
        : [
            { key: 'idea_validation', label: 'Idea Validation', data: response.data.idea_validation },
            { key: 'market_research', label: 'Market Research', data: response.data.market_research },
            { key: 'financial_model', label: 'Financial Model', data: response.data.financial_model },
            { key: 'investor_pitch', label: 'Investor Pitch', data: response.data.investor_pitch },
            { key: 'startup_roadmap', label: 'Startup Roadmap', data: response.data.startup_roadmap },
          ];

      sections.forEach((section, index) => {
        const timer = setTimeout(() => {
          setResults((current) => ({ ...current, [section.key]: section.data }));
          setVisibleSections((current) => [...current, section.key]);
          setChatMessages((current) => [
            ...current,
            {
              id: `${section.key}-${Date.now()}`,
              role: 'assistant',
              text: `${section.label} complete.`,
            },
          ]);

          if (index === sections.length - 1) {
            setAnalysisComplete(true);
            setLoading(false);
            logger.info('Analysis pipeline complete');
          }
        }, 650 * (index + 1));
        timersRef.current.push(timer);
      });

      // Safety fallback: if for some reason the scheduled timers do not run
      // (e.g. an unexpected render error), ensure the UI doesn't stay stuck
      // in the loading state indefinitely.
      const fallbackTimeout = setTimeout(() => {
        setAnalysisComplete(true);
        setLoading(false);
        logger.warn('Fallback: forcing analysis to complete after timeout');
      }, 650 * (sections.length + 1) + 5000);
      timersRef.current.push(fallbackTimeout);

      setChatMessages((current) => [
        ...current,
        {
          id: `next-${Date.now()}`,
          role: 'assistant',
          text: response.data.next_steps?.length
            ? `Next steps: ${response.data.next_steps.join(' • ')}`
            : 'Next steps are ready in the roadmap panel.',
        },
      ]);
    } catch (submitError) {
      setLoading(false);
      const errorMsg = submitError.message || 'Unable to analyze profile right now.';
      setError(errorMsg);
      
      logger.trackError('Analysis submit', submitError, { track });
      
      setChatMessages((current) => [
        ...current,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          text: 'The analysis could not finish. Please check the backend connection and try again.',
        },
      ]);
    }
  };

  const handleSendChatMessage = async (message) => {
    if (!message.trim()) return;

    logger.trackAction('Chat message sent', { messageLength: message.length });

    setChatMessages((current) => [
      ...current,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        text: message,
        timestamp: new Date().toISOString(),
      },
    ]);

    setIsWaitingForChatResponse(true);

    try {
      const response = await sendChatMessage(message);
      setChatMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: response.data.response,
          timestamp: new Date().toISOString(),
        },
      ]);
      logger.info('Chat response received');
    } catch (chatError) {
      logger.trackError('Chat message', chatError);
      
      setChatMessages((current) => [
        ...current,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          text: `I encountered an issue: ${chatError.message}. Please try again.`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsWaitingForChatResponse(false);
    }
  };

  const handleReset = () => {
    resetAnalysisState();
    setChatMessages(INITIAL_MESSAGES);
    setScreen('profile');
  };

  return (
    <ErrorBoundary>
      <ToastContainer />
      <main className="min-h-screen text-slate-100">
        {screen === 'landing' && (
          <LandingPage
            onStart={startFromLanding}
            onDemo={() => setScreen('demo')}
          />
        )}

        {screen === 'demo' && (
          <DemoPage onExit={() => setScreen('landing')} />
        )}

        {screen === 'profile' && (
          <ProfilePage
            track={track}
            loading={loading}
            error={error}
            onBack={() => setScreen('landing')}
            onSubmit={handleSubmit}
            onTrackChange={setTrack}
          />
        )}

        {screen === 'dashboard' && (
          <DashboardPage
            track={track}
            loading={loading}
            analysisComplete={analysisComplete}
            messages={chatMessages}
            visibleSections={visibleSections}
            results={results}
            onSendMessage={handleSendChatMessage}
            isWaitingForResponse={isWaitingForChatResponse}
            onReset={handleReset}
          />
        )}
      </main>
    </ErrorBoundary>
  );
}
