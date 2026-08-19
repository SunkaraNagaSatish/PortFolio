import BackgroundScene from './BackgroundScene';

export default function BackgroundEffects({ reduceMotion }) {
  return (
    <>
      <BackgroundScene reduceMotion={reduceMotion} />
      <div className="glow" />
      <div id="noise" />
    </>
  );
}
