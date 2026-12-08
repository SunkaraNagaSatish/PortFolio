import { tickerStack } from '../data/portfolio';

export default function Ticker() {
  const items = [...tickerStack, ...tickerStack];

  return (
    <div className="ticker">
      <div className="ticker-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>
            <b>✓</b>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
