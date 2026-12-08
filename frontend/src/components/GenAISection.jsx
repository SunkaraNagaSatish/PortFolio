import { genaiCards } from '../data/portfolio';
import RagSandbox from './RagSandbox';

export default function GenAISection() {
  return (
    <section className="sec wrap" id="genai">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          Specialization
        </div>
        <h2>GenAI engineering</h2>
      </div>
      <div className="genai-grid">
        {genaiCards.map((card) => (
          <div key={card.title} className="genai-card reveal">
            <div className="gi-icon">{card.icon}</div>
            <h4>{card.title}</h4>
            <ul>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Interactive Vector Search & RAG Sandbox */}
      <RagSandbox />
    </section>
  );
}
