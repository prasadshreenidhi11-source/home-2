
import { Quote, Star } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Client Feedback",
    role: "Physiotherapy Experience",
    text: "The team made me feel comfortable and supported throughout my rehabilitation journey. The care and encouragement made a real difference.",
  },
  {
    name: "Client Feedback",
    role: "Rehabilitation Experience",
    text: "A welcoming team that takes the time to understand individual needs and provide personalised support.",
  },
  {
    name: "Client Feedback",
    role: "Healthcare Experience",
    text: "The professional approach, friendly environment and ongoing guidance made the experience much more comfortable.",
  },
  {
    name: "Client Feedback",
    role: "Physiotherapy Experience",
    text: "I appreciated the attention, patience and encouragement from the team throughout my treatment.",
  },
  {
    name: "Client Feedback",
    role: "Recovery Experience",
    text: "A supportive environment with a team that genuinely cares about helping people work towards their goals.",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <article className="pp-testimonial-card">
      <div className="pp-testimonial-top">
        <span className="pp-testimonial-quote-icon">
          <Quote size={23} />
        </span>

        <div className="pp-testimonial-stars" aria-label="5 stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={14} fill="currentColor" />
          ))}
        </div>
      </div>

      <p className="pp-testimonial-text">
        “{testimonial.text}”
      </p>

      <div className="pp-testimonial-author">
        <div className="pp-testimonial-avatar">
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <h3>{testimonial.name}</h3>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </article>
  );
}

function Testimonials() {
  return (
    <section className="pp-testimonials" id="testimonials">
      <div className="pp-testimonials-container">

        <div className="pp-testimonials-heading">
          <span className="pp-testimonials-eyebrow">
            <span />
            PATIENT EXPERIENCES
            <span />
          </span>

          <h2>
            Stories That
            <span> Inspire Recovery.</span>
          </h2>

          <p>
            Every recovery journey is different.
            Discover the experiences and feedback shared by our community.
          </p>
        </div>

      </div>

      {/* INFINITE TESTIMONIAL MARQUEE */}

      <div className="pp-testimonial-marquee">
        <div className="pp-testimonial-track">

          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard
              testimonial={testimonial}
              key={`${testimonial.role}-${index}`}
            />
          ))}

        </div>
      </div>

      <div className="pp-testimonials-footer">
        <span />
        <p>Every step forward deserves to be celebrated.</p>
        <span />
      </div>
    </section>
  );
}

export default Testimonials;
