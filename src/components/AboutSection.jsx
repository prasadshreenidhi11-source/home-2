
import { useEffect, useRef, useState } from 'react'
import './AboutSection.css'

const ACTIONS = [
  {
    id: 'book',
    title: 'Book an Appointment',
    description: 'Find a suitable time at one of our locations.',
    cta: 'Book Online Now',
    href: '#contact',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'refer',
    title: 'Refer Someone',
    description: 'Submit a referral for yourself or someone else.',
    cta: 'Provide a Referral',
    href: '#contact',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Us',
    description: 'Our team is here to help.',
    cta: 'Send Us a Message',
    href: '#contact',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

export default function AboutSection() {
  const sectionRef = useRef(null)

  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const node = sectionRef.current

    if (!node || isVisible) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      className={`pp-about${isVisible ? ' is-visible' : ''}`}
      id="about"
      ref={sectionRef}
      aria-label="About Us"
    >
      <div className="pp-about__container">

        {/* ABOUT CONTENT */}

        <div className="pp-about__content">

          {/* HEADING */}

          <div className="pp-about__intro">

            <div className="pp-about__label">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M13.5 2.5C8.5 2.5 4.5 5.5 3.5 11.5C3.5 11.5 6.5 12.5 10 10C12.5 8.2 13.5 5.5 13.5 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.5 13.5C4.5 10.5 6.5 8.5 9.5 6.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <span>About Us</span>
            </div>

            <h2 className="pp-about__heading">
              We offer rehabilitation for all specialty areas,{' '}
              <span className="pp-about__heading-accent">
                chest physiotherapy
              </span>
              , home and mobile services,{' '}
              <span className="pp-about__heading-accent">NDIS.</span>
            </h2>

          </div>

          {/* DESCRIPTION AND CTA */}

          <div className="pp-about__details">

            <p className="pp-about__description">
              As a multidisciplinary team of clinical experts, we provide caring and individualised
              interventions to help you improve and recover holistically. And we make it fun and
              engaging!
            </p>

            <p className="pp-about__supporting">
              Through compassionate care and personalised rehabilitation, we empower you to build
              strength and live with greater independence.
            </p>

            <a href="#services" className="pp-about__cta">
              <span>Discover Our Approach</span>

              <span className="pp-about__cta-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>

          </div>

        </div>

        {/* VIDEO */}

        <div className="pp-about__media">

          <div className="pp-about__video-frame">
            <video
              className="pp-about__video"
              src="/videos/about.mp4"
              muted
              playsInline
              preload="metadata"
              onMouseEnter={(e) => {
                if (
                  e.currentTarget.paused &&
                  e.currentTarget.currentTime === 0
                ) {
                  e.currentTarget.play()
                }
              }}
            />
          </div>

        </div>

       
       

      </div>
    </section>
  )
}
