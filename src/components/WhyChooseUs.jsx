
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

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <article className="pp-choose-card">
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
  const leftFeatures = features.filter(
    (feature) => feature.side === "left"
  );

  const rightFeatures = features.filter(
    (feature) => feature.side === "right"
  );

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
            Expert care, personalised support and a team that believes
            in what you are capable of achieving.
          </p>
        </div>

        {/* FEATURES AND CENTRE IMAGE */}

        <div className="pp-choose-layout">

          {/* LEFT FEATURE CARDS */}

          <div className="pp-choose-column pp-choose-left">
            {leftFeatures.map((feature) => (
              <FeatureCard
                feature={feature}
                key={feature.number}
              />
            ))}
          </div>

          {/* CENTRE TEAM IMAGE */}

          <div className="pp-choose-centre">
            <div className="pp-choose-image-glow" />

            <div className="pp-choose-image-wrap">
              <img
                src="/images/physio-team.png"
                alt="Physio Partners healthcare team"
                loading="lazy"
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
                feature={feature}
                key={feature.number}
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
