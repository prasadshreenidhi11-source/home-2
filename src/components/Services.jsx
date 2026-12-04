
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Rehabilitation",
    image: "/images/rehabilitation.jpg",
    description:
      "Personalised rehabilitation programs to rebuild strength, restore movement and support your recovery.",
  },
  {
    number: "02",
    title: "Chest Physiotherapy",
    image: "/images/chest-physiotherapy.jpg",
    description:
      "Specialised respiratory care to support breathing, airway clearance and improve chest health.",
  },
  {
    number: "03",
    title: "NDIS Services",
    image: "/images/ndis-services.jpg",
    description:
      "Individualised allied health support to build confidence, improve abilities and encourage independence.",
  },
  {
    number: "04",
    title: "Home & Mobile Health",
    image: "/images/home-mobile-health.jpg",
    description:
      "Flexible healthcare delivered at home, in the gym, pool or your local community.",
  },
  {
    number: "05",
    title: "Cardiac Rehabilitation",
    image: "/images/cardiac-rehabilitation.jpg",
    description:
      "Tailored exercise, education and support to help manage heart conditions and improve fitness.",
  },
  {
    number: "06",
    title: "Pulmonary Rehabilitation",
    image: "/images/pulmonary-rehabilitation.jpg",
    description:
      "Improve lung function, manage breathlessness and build endurance with guided rehabilitation.",
  },
  {
    number: "07",
    title: "Orthopaedic Rehabilitation",
    image: "/images/orthopaedic-rehabilitation.jpg",
    description:
      "Personalised recovery programs for joint surgery, fractures and musculoskeletal injuries.",
  },
  {
    number: "08",
    title: "Neurological Rehabilitation",
    image: "/images/neurological-rehabilitation.jpg",
    description:
      "Therapy supporting movement, balance and independence after neurological conditions.",
  },
];

function Services() {
  return (
    <section className="pp-services" id="services">
      <div className="pp-services-container">

        <div className="pp-services-heading">
          <span className="pp-services-eyebrow">
            <span className="pp-services-eyebrow-line" />
            OUR SPECIALISED SERVICES
            <span className="pp-services-eyebrow-line" />
          </span>

          <h2>
            The Right Care for
            <span> Every Step Forward.</span>
          </h2>

          <p>
            Discover our specialised physiotherapy and rehabilitation
            services, thoughtfully designed around your health,
            recovery and independence.
          </p>
        </div>

        <div className="pp-services-grid">
          {services.map((service) => (
            <article className="pp-service-card" key={service.number}>
              <div className="pp-service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />

                <span className="pp-service-number">
                  {service.number}
                </span>

                <span className="pp-service-image-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>

              <div className="pp-service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#booking" className="pp-service-book">
                  <span>Book Now</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="pp-services-bottom">
          <div>
            <span className="pp-services-bottom-label">
              NEED A LITTLE GUIDANCE?
            </span>

            <p>
              Not sure which service is right for you?
              <span> Let's find the right care together.</span>
            </p>
          </div>

          <a href="#booking" className="pp-services-contact">
            Talk to Our Team
            <ArrowUpRight size={19} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
