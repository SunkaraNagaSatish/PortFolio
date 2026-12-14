import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import BootLoader from './components/BootLoader';
import BackgroundEffects from './components/BackgroundEffects';
import StatusBar from './components/StatusBar';
import TelemetryBar from './components/TelemetryBar';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import ComponentsSection from './components/ComponentsSection';
import GenAISection from './components/GenAISection';
import DeployLog from './components/DeployLog';
import Deployments from './components/Deployments';
import GitHubActivity from './components/GitHubActivity';
import Metrics from './components/Metrics';
import Badges from './components/Badges';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import CustomCursor from './components/CustomCursor';
import CommandPalette from './components/CommandPalette';

const SatishAiBot = lazy(() => import('./components/SatishAiBot'));
import { useReducedMotion } from './hooks/useReducedMotion';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useCustomCursor } from './hooks/useCustomCursor';
import { useTilt } from './hooks/useTilt';
import { useScrollSpy } from './hooks/useScrollSpy';

function App() {
  const reduceMotion = useReducedMotion();
  const [bootComplete, setBootComplete] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isRecruiterMode, setIsRecruiterMode] = useState(false);

  const { activeSection, showToTop } = useScrollSpy([
    'components',
    'genai',
    'log',
    'deployments',
    'activity',
    'metrics',
    'contact',
  ]);

  const handleBootComplete = useCallback(() => setBootComplete(true), []);

  const toggleRecruiterMode = useCallback(() => {
    setIsRecruiterMode((prev) => {
      const next = !prev;
      document.body.classList.toggle('view-recruiter', next);
      return next;
    });
  }, []);

  // Global Ctrl + K / Cmd + K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useRevealOnScroll();
  useCustomCursor(reduceMotion);
  useTilt(reduceMotion);

  return (
    <>
      <BootLoader reduceMotion={reduceMotion} onComplete={handleBootComplete} />
      <BackgroundEffects reduceMotion={reduceMotion} />
      <CustomCursor />

      {/* Recruiter View Mode Banner */}
      {isRecruiterMode && (
        <div className="wrap" style={{ paddingTop: '10px' }}>
          <div className="recruiter-banner">
            <span>
              🎯 <strong>Recruiter High-Density Mode:</strong> Highlighting key enterprise achievements &amp; metrics
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '4px 10px', fontSize: '0.72rem' }}
              onClick={toggleRecruiterMode}
            >
              Switch to Interactive ⚡
            </button>
          </div>
        </div>
      )}

      <StatusBar />
      <TelemetryBar />
      <Header
        activeSection={activeSection}
        onOpenCmdPalette={() => setIsCmdOpen(true)}
        onToggleRecruiterMode={toggleRecruiterMode}
        isRecruiterMode={isRecruiterMode}
      />
      <Hero bootComplete={bootComplete} reduceMotion={reduceMotion} />
      <Ticker />
      <ComponentsSection />
      <GenAISection />
      <DeployLog />
      <Deployments />
      <GitHubActivity />
      <Metrics />
      <Badges />
      <Testimonials />
      <Footer />
      <ToTop visible={showToTop} />
      <Suspense fallback={null}>
        <SatishAiBot />
      </Suspense>
      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onOpenBot={() => {
          const trigger = document.getElementById('satish-bot-trigger');
          if (trigger) trigger.click();
        }}
        onToggleRecruiterMode={toggleRecruiterMode}
        isRecruiterMode={isRecruiterMode}
      />
    </>
  );
}

export default App;
