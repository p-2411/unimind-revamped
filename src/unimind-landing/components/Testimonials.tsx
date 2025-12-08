import { testimonials } from "../data/testimonials";

function Testimonials() {
  return (
    <section className="section testimonials">
      <h2>What students say</h2>

      <div className="testimonials-row">
        {testimonials.map((t, index) => (
          <article className="card testimonial-card" key={index}>
            <p className="testimonial-quote">“{t.quote}”</p>

            <div className="testimonial-footer">
              <div>
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-course">{t.course}</div>
              </div>
              <div className="testimonial-rating">
                {t.rating} / 5
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
