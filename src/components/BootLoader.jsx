import { useBootSequence } from '../hooks/useBootSequence';

export default function BootLoader({ reduceMotion, onComplete }) {
  const { hidden, logHtml, progress, quote, skip } = useBootSequence(reduceMotion, onComplete);

  return (
    <div id="boot" className={hidden ? 'hide' : ''}>
      <div className="boot-mark">SN</div>
      <div id="boot-log" dangerouslySetInnerHTML={{ __html: logHtml }} />
      <div id="boot-bar">
        <div id="boot-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      {quote && (
        <div className="boot-quote-wrap">
          <span className="quote-icon">⚡</span>
          <p className="boot-quote-text">&ldquo;{quote}&rdquo;</p>
        </div>
      )}
      <button type="button" className="boot-skip" onClick={skip}>
        Skip Intro ↵
      </button>
    </div>
  );
}

