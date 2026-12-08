import { useEffect, useRef, useState, useCallback } from "react";
import {
  Stethoscope,
  HeartPulse,
  UserRoundCheck,
  HandHeart,
  ShieldCheck,
  Activity,
} from "lucide-react";

import "./WhyChooseUs.css";

const features = [
  {
    number: "01",
    title: "Experienced Professionals",
    description:
      "Our skilled and experienced team is committed to guiding you through every stage of your recovery.",
    icon: Stethoscope,
    side: "left",
  },
  {
    number: "02",
    title: "Personalised Treatment",
    description:
      "Individual treatment and rehabilitation programs designed around your unique needs and goals.",
    icon: UserRoundCheck,
    side: "left",
  },
  {
    number: "03",
    title: "Whole-Person Approach",
    description:
      "We combine education, support, exercise and therapeutic treatments to care for your mind and body.",
    icon: HeartPulse,
    side: "left",
  },
  {
    number: "04",
    title: "No Gap Fees",
    description:
      "No gap fees for eligible clients under DVA, Medicare EPC Care Plans, NDIS, TAC and WorkSafe.",
    icon: ShieldCheck,
    side: "right",
  },
  {
    number: "05",
    title: "Comprehensive Rehabilitation",
    description:
      "A range of rehabilitation and treatment approaches to help manage new diagnoses and chronic conditions.",
    icon: Activity,
    side: "right",
  },
  {
    number: "06",
    title: "Support at Every Step",
    description:
      "We provide ongoing guidance and encouragement to help you build confidence and reach your goals.",
    icon: HandHeart,
    side: "right",
  },
];

function FeatureCard({ feature, cardRef, isHovered, onHover, onLeave }) {
  const Icon = feature.icon;

  return (
    <article
      ref={cardRef}
      className={`pp-choose-card ${isHovered ? "is-active" : ""}`}
      onMouseEnter={() => onHover(feature.number)}
      onMouseLeave={onLeave}
    >
      <div className="pp-choose-card-top">
        <span className="pp-choose-number">{feature.number}</span>

        <span className="pp-choose-icon">
          <Icon size={22} strokeWidth={1.7} />
        </span>
      </div>

      <h3>{feature.title}</h3>

      <p>{feature.description}</p>

      <span className="pp-choose-card-line" />
    </article>
  );
}

function WhyChooseUs() {
  const layoutRef = useRef(null);
  const centreRef = useRef(null);
  const cardRefs = useRef({});

  const [paths, setPaths] = useState([]);
  const [inView, setInView] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const leftFeatures = features.filter((feature) => feature.side === "left");
  const rightFeatures = features.filter((feature) => feature.side === "right");

  const computeLeapPaths = useCallback(() => {
    const layoutEl = layoutRef.current;
    const centreEl = centreRef.current;
    if (!layoutEl || !centreEl) return;

    // Hide SVG leap lines on mobile single-column stack
    if (window.innerWidth <= 600) {
      setPaths([]);
      return;
    }

    const layoutRect = layoutEl.getBoundingClientRect();
    const centreRect = centreEl.getBoundingClientRect();

    // Anchor center point slightly above vertical middle of the physio image
    const originX = centreRect.left - layoutRect.left + centreRect.width / 2;
    const originY = centreRect.top - layoutRect.top + centreRect.height * 0.45;

    const computed = features
      .map((feature, index) => {
        const cardEl = cardRefs.current[feature.number];
        if (!cardEl) return null;

        const cardRect = cardEl.getBoundingClientRect();
        const isLeft = feature.side === "left";

        // Target inner edge of each card
        const endX = isLeft
          ? cardRect.right - layoutRect.left
          : cardRect.left - layoutRect.left;
        const endY = cardRect.top - layoutRect.top + cardRect.height * 0.5;

        // Start slightly offset from the center spine of the image
        const startX = originX + (isLeft ? -28 : 28);
        const startY = originY + (index % 3 - 1) * 18;

        // Smooth S-curve control points for organic "leap" arc
        const dx = endX - startX;
        const cp1X = startX + dx * 0.45;
        const cp1Y = startY - 14;
        const cp2X = startX + dx * 0.62;
        const cp2Y = endY;

        const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1X.toFixed(
          1
        )} ${cp1Y.toFixed(1)}, ${cp2X.toFixed(1)} ${cp2Y.toFixed(
          1
        )}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

        return {
          id: feature.number,
          d,
          startX,
          startY,
          endX,
          endY,
          delay: index * 0.14,
        };
      })
      .filter(Boolean);

    setPaths(computed);
  }, []);

  // Trigger leap animation when scrolled into view
  useEffect(() => {
    const el = layoutRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Recalculate SVG paths on mount, image load, and resize
  useEffect(() => {
    computeLeapPaths();

    const resizeObserver = new ResizeObserver(() => {
      computeLeapPaths();
    });

    if (layoutRef.current) {
      resizeObserver.observe(layoutRef.current);
    }

    window.addEventListener("resize", computeLeapPaths);
    const timer = setTimeout(computeLeapPaths, 350);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", computeLeapPaths);
      clearTimeout(timer);
    };
  }, [computeLeapPaths]);

  return (
    <section className="pp-choose" id="why-choose-us">
      <div className="pp-choose-container">
        {/* SECTION HEADING */}
        <div className="pp-choose-heading">
          <span className="pp-choose-eyebrow">
            <span />
            WHY CHOOSE PHYSIO PARTNERS
            <span />
          </span>

          <h2>
            Your Recovery.
            <span> Our Commitment.</span>
          </h2>

          <p>
            Expert care, personalised support and a team that believes in what
            you are capable of achieving.
          </p>
        </div>

        {/* FEATURES AND CENTRE IMAGE */}
        <div className="pp-choose-layout" ref={layoutRef}>
          {/* SVG LEAP LINE OVERLAY */}
          {paths.length > 0 && (
            <svg
              className={`pp-choose-leap-svg ${inView ? "is-visible" : ""}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="ppLeapGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#06483e" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#ad3453" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#06483e" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {paths.map((item) => {
                const isActive = hoveredCard === item.id;
                return (
                  <g
                    key={item.id}
                    className={`pp-leap-group ${isActive ? "is-active" : ""}`}
                    style={{ "--leap-delay": `${item.delay}s` }}
                  >
                    {/* Subtle base guide track */}
                    <path d={item.d} className="pp-leap-track" />

                    {/* Animated drawing line */}
                    <path
                      d={item.d}
                      pathLength="100"
                      className="pp-leap-draw"
                    />

                    {/* Traveling light pulse from image to card */}
                    <path
                      d={item.d}
                      pathLength="100"
                      className="pp-leap-pulse"
                    />

                    {/* Origin dot on image */}
                    <circle
                      cx={item.startX}
                      cy={item.startY}
                      r="3.5"
                      className="pp-leap-node-origin"
                    />

                    {/* Target dot on card edge */}
                    <circle
                      cx={item.endX}
                      cy={item.endY}
                      r="4.5"
                      className="pp-leap-node-target"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* LEFT FEATURE CARDS */}
          <div className="pp-choose-column pp-choose-left">
            {leftFeatures.map((feature) => (
              <FeatureCard
                key={feature.number}
                feature={feature}
                cardRef={(el) => (cardRefs.current[feature.number] = el)}
                isHovered={hoveredCard === feature.number}
                onHover={setHoveredCard}
                onLeave={() => setHoveredCard(null)}
              />
            ))}
          </div>

          {/* CENTRE TEAM IMAGE */}
          <div className="pp-choose-centre" ref={centreRef}>
            <div className="pp-choose-image-glow" />

            <div className="pp-choose-image-wrap">
              <img
                src="/images/physio-team.png"
                alt="Physio Partners healthcare team"
                loading="lazy"
                onLoad={computeLeapPaths}
              />
            </div>

            <div className="pp-choose-image-caption">
              <span className="pp-choose-caption-dot" />
              <span>CARE THAT MOVES YOU FORWARD</span>
            </div>
          </div>

          {/* RIGHT FEATURE CARDS */}
          <div className="pp-choose-column pp-choose-right">
            {rightFeatures.map((feature) => (
              <FeatureCard
                key={feature.number}
                feature={feature}
                cardRef={(el) => (cardRefs.current[feature.number] = el)}
                isHovered={hoveredCard === feature.number}
                onHover={setHoveredCard}
                onLeave={() => setHoveredCard(null)}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="pp-choose-bottom">
          <span className="pp-choose-bottom-line" />

          <p>
            Be amazed at what you can be capable of...
            <strong> Be amazed by you.</strong>
          </p>

          <span className="pp-choose-bottom-line" />
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
