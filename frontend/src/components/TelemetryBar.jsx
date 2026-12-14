import { useEffect, useState } from 'react';
import { recordVisit } from '../utils/aiApi';

export default function TelemetryBar() {
  const [latency, setLatency] = useState(14);
  const [tokens, setTokens] = useState(194);
  const [visitsToday, setVisitsToday] = useState(null);

  // Micro jitter for live system feel
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(12 + Math.floor(Math.random() * 6));
      setTokens(190 + Math.floor(Math.random() * 8));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Real visitor count from the backend
  useEffect(() => {
    recordVisit().then((data) => {
      if (data) setVisitsToday(data.today);
    });
  }, []);

  return (
    <div className="telemetry-bar">
      <div className="wrap telemetry-inner">
        <div className="telemetry-item">
          <span className="telemetry-dot live" />
          <span className="telemetry-label">WebSocket:</span>
          <span className="telemetry-val">{latency}ms</span>
        </div>
        <div className="telemetry-divider" />
        <div className="telemetry-item">
          <span className="telemetry-label">Vector Store:</span>
          <span className="telemetry-val">{tokens} vectors (ChromaDB)</span>
        </div>
        <div className="telemetry-divider" />
        <div className="telemetry-item">
          <span className="telemetry-label">TTFT:</span>
          <span className="telemetry-val">~140ms</span>
        </div>
        <div className="telemetry-divider" />
        <div className="telemetry-item">
          <span className="telemetry-label">AI Cost Optimizer:</span>
          <span className="telemetry-val highlight">$0.0024 / query</span>
        </div>
        {visitsToday !== null && (
          <>
            <div className="telemetry-divider" />
            <div className="telemetry-item">
              <span className="telemetry-label">Visitors today:</span>
              <span className="telemetry-val highlight">{visitsToday}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
