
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
} from "lucide-react";
import "./HeroSection.css";





function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="pp-hero">
      <video
        className="pp-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="pp-hero-overlay" />

     

      <header className="pp-header">
        <a className="pp-brand" href="#home" aria-label="Physio Partners home">
          <img src="/images/logo.svg" alt="Physio Partners" />
        </a>

        <nav className={`pp-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Nav</a>
          <a href="#mobility" onClick={() => setMenuOpen(false)}>Mobility</a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
        </nav>

        <div className="pp-header-actions">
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
