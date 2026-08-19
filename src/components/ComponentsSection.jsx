import { useEffect, useRef } from 'react';
import { components } from '../data/portfolio';

function UptimeBars() {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const barCount = parseInt(container.dataset.bars || '16', 10);
    container.replaceChildren();

    for (let i = 0; i < barCount; i += 1) {
      const span = document.createElement('span');
      span.style.height = `${6 + Math.random() * 8}px`;
      container.appendChild(span);
    }
  }, []);

  return <div className="uptime" ref={ref} data-bars="18" />;
}

export default function ComponentsSection() {
  return (
    <section className="sec wrap" id="components">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          System Status
        </div>
        <h2>Components</h2>
      </div>

      {components.map((component) => (
        <div key={component.name} className="component reveal">
          <div className="c-head">
            <div className="c-name">
              <span className="d" />
              {component.name}
            </div>
            <div className="c-status">
              <UptimeBars />
              <span className="pill">Operational</span>
            </div>
          </div>
          <div className="tags">
            {component.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
