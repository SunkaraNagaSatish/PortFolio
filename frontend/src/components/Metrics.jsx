import { useEffect, useRef, useState } from 'react';
import { metrics } from '../data/portfolio';

function MetricNumber({ target, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const duration = 1200;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setDisplay(`${Math.round(target * eased)}${suffix}`);
            if (progress < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          observer.unobserve(element);
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, suffix]);

  return (
    <span className="num" ref={ref}>
      {display}
    </span>
  );
}

function Sparkline({ path }) {
  const pathRef = useRef(null);

  useEffect(() => {
    const element = pathRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const length = element.getTotalLength();
          element.style.strokeDasharray = `${length}`;
          element.style.strokeDashoffset = `${length}`;
          requestAnimationFrame(() => {
            element.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(.16,1,.3,1)';
            element.style.strokeDashoffset = '0';
          });
          observer.unobserve(element);
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg viewBox="0 0 200 50">
      <path className="spark" ref={pathRef} d={path} />
    </svg>
  );
}

export default function Metrics() {
  return (
    <section className="sec wrap" id="metrics">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          Last 4 years
        </div>
        <h2>Metrics</h2>
      </div>
      <div className="metric-grid">
        {metrics.map((metric) => (
          <div key={metric.label} className="metric tilt reveal">
            <div className="metric-top">
              <MetricNumber target={metric.target} suffix={metric.suffix} />
              <span className="arrow">↑</span>
            </div>
            <div className="label">{metric.label}</div>
            <Sparkline path={metric.spark} />
          </div>
        ))}
      </div>
    </section>
  );
}
