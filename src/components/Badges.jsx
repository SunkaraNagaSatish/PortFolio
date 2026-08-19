import { badges } from '../data/portfolio';

export default function Badges() {
  return (
    <section className="sec wrap reveal">
      <div className="badge-row">
        {badges.map((badge) => (
          <span key={badge} className="badge">
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
