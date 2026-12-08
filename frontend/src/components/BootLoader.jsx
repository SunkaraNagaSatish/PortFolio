import { useBootSequence } from '../hooks/useBootSequence';

export default function BootLoader({ reduceMotion, onComplete }) {
  const { hidden, logHtml, progress, skip } = useBootSequence(reduceMotion, onComplete);

  if (hidden) return null;

  return (
    <div id="boot" className={`boot-overlay ${hidden ? 'hide' : ''}`}>
      <div className="boot-terminal">
        <div className="boot-mark">SN</div>
        <div id="boot-log" dangerouslySetInnerHTML={{ __html: logHtml }} />
        <div id="boot-bar">
          <div id="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <button type="button" className="boot-skip" onClick={skip}>
          Enter Portfolio ↵
        </button>
      </div>
    </div>
  );
}
