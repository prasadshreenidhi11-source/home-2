
import { ArrowUpRight, Phone } from "lucide-react";
import "./CTA.css";

function CTA() {
  return (
    <section className="pp-cta-section" id="booking">
      <div className="pp-cta-container">
        <div className="pp-cta-card">
          <div className="pp-cta-overlay" />

          <div className="pp-cta-content">
            <span className="pp-cta-eyebrow">
              YOUR JOURNEY TO BETTER MOVEMENT
            </span>

            <h2>
              Ready to Feel
              <br />
              <span>Better Every Day?</span>
            </h2>

            <p>
              Take the first step towards better movement, less discomfort
              and a healthier lifestyle. Our team is here to support you
              every step of the way.
            </p>

            <div className="pp-cta-actions">
              <a href="#contact" className="pp-cta-primary">
                Book an Appointment
                <ArrowUpRight size={18} />
              </a>

              <a href="tel:0387654321" className="pp-cta-secondary">
                <Phone size={17} />
                Talk to Our Team
              </a>
            </div>
          </div>

          <div className="pp-cta-bottom-note">
            <span className="pp-cta-dot" />
            Personalised care. Meaningful progress.
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
