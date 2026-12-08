import { useClock } from '../hooks/useClock';

export default function StatusBar() {
  const time = useClock();

  return (
    <div className="status-bar">
      <div className="wrap">
        <span className="ok">
          <span className="dot" />
          All systems operational
        </span>
        <span className="clock">{time}</span>
      </div>
    </div>
  );
}
