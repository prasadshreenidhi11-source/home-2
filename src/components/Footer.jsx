import { ArrowUpRight } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="pp-footer">
      <div className="pp-footer-container">

        {/* CTA strip */}
        <div className="pp-footer-cta">
          <h3>Ready to move better? Let’s get you started.</h3>
          <a href="#contact" className="pp-footer-btn">
            Book an Appointment
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="pp-footer-main">
          <div className="pp-footer-brand">
            <a href="#home" className="pp-footer-logo">
              <img src="/images/logo.svg" alt="Physio Partners" />
            </a>

            <p>
              Helping you move better, feel stronger and live
              healthier through personalised physiotherapy care.
            </p>
          </div>

          <div className="pp-footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#locations">Our Locations</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="pp-footer-links">
            <h4>Get Started</h4>
            <a href="#contact">
              Book an Appointment
              <ArrowUpRight size={14} />
            </a>
            <a href="#locations">Find a Clinic</a>
            <a href="#services">Explore Treatments</a>
          </div>
        </div>

        <div className="pp-footer-bottom">
          <p>
            © {new Date().getFullYear()} Physio Partners. All rights reserved.
          </p>

          <a href="#privacy">Privacy Policy</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
