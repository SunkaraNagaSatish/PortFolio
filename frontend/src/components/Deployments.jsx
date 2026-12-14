import { useState } from 'react';
import { deployments } from '../data/portfolio';

function DeploymentCard({ deployment }) {
  const [open, setOpen] = useState(false);
  const progressPill = deployment.statusVariant === 'progress';

  return (
    <div
      className={`dcard tilt reveal${deployment.cyan ? ' cyan' : ''}${open ? ' open' : ''}`}
      id={deployment.id}
    >
      <div className="dcard-head">
        <h3>{deployment.title}</h3>
        <span
          className="pill"
          style={
            progressPill
              ? {
                  color: 'var(--violet)',
                  borderColor: 'rgba(124,92,255,.35)',
                  background: 'var(--violet-soft)',
                }
              : undefined
          }
        >
          {deployment.status}
        </span>
      </div>
      <p>{deployment.description}</p>
      <div className="tags">
        {deployment.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="dcard-toggle"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="chev">▾</span>
        <span className="txt">{open ? 'Hide details' : 'Show details'}</span>
      </button>
      <div className="dcard-more">
        <div className="dcard-more-inner">
          {deployment.caseStudy ? (
            <div className="case-study">
              <div className="case-block">
                <span className="case-label">Problem</span>
                <p>{deployment.caseStudy.problem}</p>
              </div>
              <div className="case-block">
                <span className="case-label">Approach</span>
                <ul>
                  {deployment.caseStudy.approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="case-block">
                <span className="case-label">Impact</span>
                <ul>
                  {deployment.caseStudy.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <ul>
              {deployment.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Deployments() {
  return (
    <section className="sec wrap" id="deployments">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          Projects
        </div>
        <h2>Active deployments</h2>
      </div>
      <div className="deploy-grid">
        {deployments.map((deployment) => (
          <DeploymentCard key={deployment.id} deployment={deployment} />
        ))}
      </div>
    </section>
  );
}
