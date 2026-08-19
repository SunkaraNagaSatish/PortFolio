import BootLoader from './components/BootLoader';
import BackgroundEffects from './components/BackgroundEffects';
import StatusBar from './components/StatusBar';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import ComponentsSection from './components/ComponentsSection';
import GenAISection from './components/GenAISection';
import DeployLog from './components/DeployLog';
import Deployments from './components/Deployments';
import Metrics from './components/Metrics';
import Badges from './components/Badges';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import CustomCursor from './components/CustomCursor';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useCustomCursor } from './hooks/useCustomCursor';
import { useTilt } from './hooks/useTilt';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useCallback, useState } from 'react';

function App() {
  const reduceMotion = useReducedMotion();
  const [bootComplete, setBootComplete] = useState(false);
  const { activeSection, showToTop } = useScrollSpy([
    'components',
    'genai',
    'log',
    'deployments',
    'metrics',
    'contact',
  ]);

  const handleBootComplete = useCallback(() => setBootComplete(true), []);

  useRevealOnScroll();
  useCustomCursor(reduceMotion);
  useTilt(reduceMotion);

  return (
    <>
      <BootLoader reduceMotion={reduceMotion} onComplete={handleBootComplete} />
      <BackgroundEffects reduceMotion={reduceMotion} />
      <CustomCursor />
      <StatusBar />
      <Header activeSection={activeSection} />
      <Hero bootComplete={bootComplete} reduceMotion={reduceMotion} />
      <Ticker />
      <ComponentsSection />
      <GenAISection />
      <DeployLog />
      <Deployments />
      <Metrics />
      <Badges />
      <Footer />
      <ToTop visible={showToTop} />
    </>
  );
}

export default App;
