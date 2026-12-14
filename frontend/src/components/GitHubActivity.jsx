import { contact } from '../data/portfolio';
import { useGitHubActivity } from '../hooks/useGitHubActivity';

export default function GitHubActivity() {
  const { items, loading, error } = useGitHubActivity(contact.githubUsername);

  return (
    <section className="sec wrap" id="activity">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          Live
        </div>
        <h2>GitHub activity</h2>
      </div>

      {loading && <div className="activity-status">Fetching live activity…</div>}
      {!loading && error && (
        <div className="activity-status">
          Couldn&apos;t load live activity right now — see the full history on{' '}
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </div>
      )}
      {!loading && !error && items.length === 0 && (
        <div className="activity-status">No recent public activity.</div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="log">
          {items.map((item) => (
            <div key={item.id} className="log-item">
              <div className="log-meta">
                <span className="activity-icon">{item.icon}</span>
                <span>{item.time}</span>
              </div>
              <p className="activity-text">{item.text}</p>
              {item.sub && <p className="activity-sub">{item.sub}</p>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
