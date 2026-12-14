import { lazy, Suspense } from 'react';

const BackgroundScene = lazy(() => import('./BackgroundScene'));

export default function BackgroundEffects({ reduceMotion }) {
  return (
    <>
      <Suspense fallback={null}>
        <BackgroundScene reduceMotion={reduceMotion} />
      </Suspense>
      <div className="glow" />
      <div id="noise" />
    </>
  );
}
