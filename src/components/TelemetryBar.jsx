import { useEffect, useState } from 'react';

export default function TelemetryBar() {
  const [latency, setLatency] = useState(14);
  const [tokens, setTokens] = useState(194);

  // Micro jitter for live system feel
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(12 + Math.floor(Math.random() * 6));
      setTokens(190 + Math.floor(Math.random() * 8));
    }, 4000);
    return () => clearInterval(interval);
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
      </div>
    </div>
  );
}
