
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

import "./HeroTwo.css";

function HeroTwo() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="pp-two-hero">
      <video
        className="pp-two-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero2.mp4" type="video/mp4" />
      </video>

      <div className="pp-two-overlay" />

      {/* HEADER */}

      <header className="pp-two-header">
        <a
          href="#home-two"
          className="pp-two-brand"
          aria-label="Physio Partners home"
        >
          <img src="/images/logo.svg" alt="Physio Partners" />
        </a>

        <nav className={`pp-two-nav ${menuOpen ? "pp-two-nav-open" : ""}`}>
          <a href="#home-two" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#mobility" onClick={() => setMenuOpen(false)}>
            Mobility
          </a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>
            Resources
          </a>
        </nav>

        <div className="pp-two-actions">
          <a href="#login" className="pp-two-login">
            Login
          </a>

          <a href="#booking" className="pp-two-book">
            Book Now <ArrowRight size={19} />
          </a>
        </div>

        <button
          className="pp-two-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO CONTENT */}

      <section className="pp-two-content" id="home-two">
        <div className="pp-two-copy">

          <div className="pp-two-eyebrow">
            <Heart size={24} />
            <span>Expert Physiotherapy &amp; NDIS Care</span>
          </div>

          <h1>
            Move Better,
            <span className="pp-two-red">Live Pain-Free</span>
            <span>with Partners in Care.</span>
          </h1>

          <p className="pp-two-description">
            Personalised physiotherapy, rehabilitation, and NDIS
            mobility support designed to help you regain strength,
            manage pain, and live life to the fullest.
          </p>

          <div className="pp-two-buttons">
            <a href="#booking" className="pp-two-primary">
              Book Appointment <ArrowRight size={20} />
            </a>

            <a href="#services" className="pp-two-secondary">
              Explore Our Services
            </a>
          </div>

          <div className="pp-two-trust">

            <div className="pp-two-trust-item">
              <ShieldCheck />
              <span>
                NDIS Registered
                <br />
                Provider
              </span>
            </div>

            <span className="pp-two-divider" />

            <div className="pp-two-trust-item">
              <Users />
              <span>
                Personalised
                <br />
                Care
              </span>
            </div>

            <span className="pp-two-divider" />

            <div className="pp-two-trust-item">
              <Heart />
              <span>
                Better Mobility
                <br />
                &amp; Independence
              </span>
            </div>

          </div>
        </div>

        {/* FLOATING VISUAL ELEMENTS */}

        <div className="pp-two-visual">

          <div className="pp-two-orbit pp-two-orbit-one" />
          <div className="pp-two-orbit pp-two-orbit-two" />

          <div className="pp-two-card pp-two-recover">
            <div className="pp-two-card-icon">
              <Activity />
            </div>

            <span>
              Recover
              <br />
              Stronger
            </span>

            <ArrowUpRight className="pp-two-card-arrow" />
          </div>

          <div className="pp-two-card pp-two-independent">
            <div className="pp-two-card-icon">
              <Leaf />
            </div>

            <span>
              Live
              <br />
              Independently
            </span>

            <ArrowRight className="pp-two-card-arrow" />
          </div>

        </div>
      </section>
    </main>
  );
}

export default HeroTwo;
