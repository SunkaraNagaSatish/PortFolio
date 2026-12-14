import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="sec wrap" id="testimonials">
      <div className="sec-head reveal">
        <div className="eyebrow">
          <span className="tick" />
          Recommendations
        </div>
        <h2>What people say</h2>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div key={item.quote} className="testimonial-card reveal">
            <span className="testimonial-sample-tag">Sample — pending real quote</span>
            <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
            <div className="testimonial-attribution">
              <span className="testimonial-name">{item.name}</span>
              <span className="testimonial-role">{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
