import { deployLog } from '../data/portfolio';

export default function DeployLog() {
  return (
    <section className="sec wrap" id="log">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          History
        </div>
        <h2>Deploy log</h2>
      </div>
      <div className="log">
        {deployLog.map((entry) => (
          <div
            key={entry.title}
            className={`log-item reveal${entry.active ? ' active' : ''}`}
          >
            <div className="log-meta">
              <span className={`log-tag ${entry.tag}`}>{entry.tagLabel}</span>
              {entry.meta}
            </div>
            <h4>{entry.title}</h4>
            <ul>
              {entry.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
