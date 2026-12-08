import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Activity,
  ShieldCheck,
  Users,
  Leaf,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import "./HeroSection.css";





function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <main className="pp-hero">
     <img
  className="pp-hero-video"
  src="/images/hero.jpg"
  alt=""
  aria-hidden="true"
/>

      <div className="pp-hero-overlay" />
      <div className="pp-hero-fade" />
      

     

      <header className="pp-header">
        <a className="pp-brand" href="#home" aria-label="Physio Partners home">
          <img src="/images/logo.svg" alt="Physio Partners" />
        </a>

        <nav className={`pp-nav ${menuOpen ? "nav-open" : ""}`}>
          
<div
  className={`pp-nav-services ${servicesOpen ? "services-open" : ""}`}
  onMouseEnter={() => {
    if (window.innerWidth > 760) setServicesOpen(true);
  }}
  onMouseLeave={() => {
    if (window.innerWidth > 760) setServicesOpen(false);
  }}
>
  <button
    type="button"
    className="pp-nav-services-trigger"
    onClick={() => {
      if (window.innerWidth <= 760) {
        setServicesOpen((prev) => !prev);
      }
    }}
    aria-expanded={servicesOpen}
  >
    Services
    <ChevronDown className="services-chevron" size={16} strokeWidth={2} />
  </button>

  <div className="pp-mega-menu">
    <div className="pp-mega-menu-heading">
      <span>WHAT WE OFFER</span>
      <h3>Explore Our Services</h3>
      <p>
        Personalised care to help you move better and live healthier.
      </p>
    </div>

    <div className="pp-mega-menu-grid">
      {[
        "Rehabilitation",
        "Chest Physiotherapy",
        "NDIS Services",
        "Home and Mobile Health",
        "Cardiac Rehabilitation",
        "Pulmonary Rehabilitation",
        "Pelvic Floor Rehabilitation",
        "Oncology Prehabilitation",
        "Orthopaedic Rehabilitation",
        "Neurological Rehabilitation",
        "Pain Management",
        "Hydrotherapy",
        "Home Visit Physiotherapy",
        "Telehealth",
        "Medicare Plans",
      ].map((service, index) => (
        <div className="pp-mega-menu-item" key={service}>
          <span className="pp-mega-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{service}</span>
        </div>
      ))}
    </div>

    <div className="pp-mega-menu-footer">
      <span>15 specialised services. One partner in care.</span>
      <span className="pp-mega-footer-accent">
        Your wellbeing matters.
      </span>
    </div>
  </div>
</div>

          <a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="#why-choose-us" onClick={() => setMenuOpen(false)}>Why Choose Us</a>
        </nav>

        <div className="pp-header-actions">
          <div className="pp-header-socials">
            <a
              href="#facebook"
              className="pp-social-link"
              aria-label="Facebook"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="#instagram"
              className="pp-social-link"
              aria-label="Instagram"
              onClick={(e) => e.preventDefault()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
          <span className="pp-header-divider" aria-hidden="true" />
          <a href="#login" className="login-link">Login</a>
          <a href="#booking" className="header-book">
            Book Now <ArrowRight size={19} />
          </a>
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="pp-hero-content" id="home">
        <div className="pp-hero-copy">
          <div className="hero-eyebrow">
            <Heart size={25} />
            <span>Expert Physiotherapy &amp; NDIS Care</span>
          </div>

          <h1>
            Move Better,
            <span className="headline-red">Live Pain-Free</span>
            <span>with Partners in Care.</span>
          </h1>

          <p className="hero-description">
            Personalised physiotherapy, rehabilitation, and NDIS
            mobility support designed to help you regain strength,
            manage pain, and live life to the fullest.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="primary-button">
              Book Appointment <ArrowRight size={20} />
            </a>

            <a href="#services" className="secondary-button">
              Explore Our Services
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <ShieldCheck />
              <span>NDIS Registered<br />Provider</span>
            </div>

            <span className="trust-divider" />

            <div className="trust-item">
              <Users />
              <span>Personalised<br />Care</span>
            </div>

            <span className="trust-divider" />

            <div className="trust-item">
              <Heart />
              <span>Better Mobility<br />&amp; Independence</span>
            </div>
          </div>
        </div>

        <div className="pp-hero-visual">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="floating-card recover-card">
            <div className="floating-icon">
              <Activity />
            </div>
            <span>Recover<br />Stronger</span>
            <ArrowUpRight className="floating-arrow" />
          </div>

          <div className="floating-card independent-card">
            <div className="floating-icon">
              <Leaf />
            </div>
            <span>Live<br />Independently</span>
            <ArrowRight className="floating-arrow" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default HeroSection;
