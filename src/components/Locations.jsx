
import { useState } from "react";

import {
  MapPin,
  ArrowUpRight,
  House,
  Dumbbell,
  Waves,
  Video,
  MoveUpRight,
} from "lucide-react";

import "./Locations.css";

const locations = [
  {
    number: "01",
    name: "Melbourne CBD",
    subtitle: "Flinders Street",
    address: "Level 2, 276 Flinders St, Melbourne VIC 3000",
    partner: "Co-located with Fitness First",
    image: "/images/branch1.png",
    map: "https://www.google.com/maps/search/?api=1&query=Level+2%2C+276+Flinders+St%2C+Melbourne+VIC+3000",
  },
  {
    number: "02",
    name: "Melbourne",
    subtitle: "QV Shopping Centre",
    address: "Level 3, QV Shopping Centre, Jane Bell Lane, Melbourne VIC 3000",
    partner: "Co-located with Fitness First QV",
    image: "/images/branch2.png",
    map: "https://www.google.com/maps/search/?api=1&query=Level+3%2C+QV+Shopping+Centre%2C+Jane+Bell+Lane%2C+Melbourne+VIC+3000",
  },
  {
    number: "03",
    name: "Doncaster East",
    subtitle: "The Movement Hive",
    address: "7 Rosella St, Doncaster East VIC 3109",
    partner: "Co-located with The Movement Hive",
    image: "/images/branch3.png",
    map: "https://www.google.com/maps/search/?api=1&query=7+Rosella+St%2C+Doncaster+East+VIC+3109",
  },
  {
    number: "04",
    name: "Mornington",
    subtitle: "Main Street",
    address: "Suite 2, 350 Main St, Mornington VIC 3936",
    partner: "Co-located with GME",
    image: "/images/branch4.png",
    map: "https://www.google.com/maps/search/?api=1&query=Suite+2%2C+350+Main+St%2C+Mornington+VIC+3936",
  },
];

const careOptions = [
  {
    icon: House,
    title: "Home & Community",
    subtitle: "Care where you feel comfortable",
  },
  {
    icon: Dumbbell,
    title: "Gym-based Rehab",
    subtitle: "Movement with purpose",
  },
  {
    icon: Waves,
    title: "Hydrotherapy & Pool",
    subtitle: "Recovery through movement",
  },
  {
    icon: Video,
    title: "Telehealth",
    subtitle: "Professional care from anywhere",
  },
];

function Locations() {
  const [activeLocation, setActiveLocation] = useState(locations[0]);

  const handleLocationSelect = (location) => {
    setActiveLocation(location);
  };

  return (
    <section className="pp-locations" id="locations">
      <div className="pp-locations-container">

        {/* BRANCH SHOWCASE */}

        <div className="pp-branch-showcase">

          {/* LEFT CONTENT */}

          <div className="pp-branch-intro">
            <span className="pp-locations-eyebrow">
              <span />
              FIND YOUR NEAREST CLINIC
            </span>

            <h2>
              Care That Comes
              <span> Closer to You.</span>
            </h2>

            <p className="pp-branch-description">
              Quality care should always be within reach. Explore
              our four convenient clinic locations across Melbourne
              and the Mornington Peninsula.
            </p>

            <div className="pp-branch-count">
              <span className="pp-branch-count-number">04</span>

              <div>
                <strong>Convenient Locations</strong>
                <span>Across Melbourne & Victoria</span>
              </div>
            </div>

            <div className="pp-branch-instruction">
              <span className="pp-branch-instruction-icon">
                <MoveUpRight size={17} />
              </span>

              <span>Explore a branch to discover more</span>
            </div>
          </div>

          {/* RIGHT BRANCH EXPLORER */}

          <div
            className="pp-branch-explorer"
            
          >

            {/* BRANCH NAME LIST */}

            <div className="pp-branch-list">
              {locations.map((location) => (
                <button
                  type="button"
                  key={location.number}
                  className={`pp-branch-trigger ${
                    activeLocation?.number === location.number
                      ? "is-active"
                      : ""
                  }`}
                  onMouseEnter={() => handleLocationSelect(location)}
                  onFocus={() => handleLocationSelect(location)}
                  onClick={() => handleLocationSelect(location)}
                  aria-pressed={activeLocation?.number === location.number}
                >
                  <span className="pp-branch-trigger-content">
                    <span className="pp-branch-trigger-number">
                      {location.number}
                    </span>

                    <span className="pp-branch-trigger-name">
                      {location.name}
                    </span>
                  </span>

                  <span className="pp-branch-trigger-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              ))}
            </div>

            {/* SEPARATE FLOATING IMAGE PREVIEW */}

            <div className="pp-branch-preview-area">
              {activeLocation && (
                <article className="pp-branch-preview is-visible">

                  <img
                    key={activeLocation.image}
                    src={activeLocation.image}
                    alt={`${activeLocation.name} physiotherapy clinic`}
                    className="pp-branch-preview-image"
                  />

                  <div className="pp-branch-preview-top">
                    <span>OUR CLINICS</span>

                    <span className="pp-branch-preview-number">
                      {activeLocation.number}
                    </span>
                  </div>

                  <div className="pp-branch-preview-content">
                    <h3>{activeLocation.name}</h3>

                    <p>{activeLocation.address}</p>

                    <span className="pp-branch-preview-partner">
                      <MapPin size={13} />
                      {activeLocation.partner}
                    </span>

                    <a
                      href={activeLocation.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pp-branch-get-location"
                      aria-label={`Get directions to ${activeLocation.name}`}
                    >
                      Get Location
                      <ArrowUpRight size={17} />
                    </a>
                  </div>

                </article>
              )}
            </div>

          </div>
        </div>

        {/* CARE BEYOND OUR CLINICS */}

        <div className="pp-locations-care">
          <div className="pp-locations-care-heading">
            <span className="pp-locations-eyebrow">
              <span />
              MORE WAYS TO RECEIVE CARE
            </span>

            <h3>
              Care That Fits
              <span> Your Lifestyle.</span>
            </h3>
          </div>

          <div className="pp-locations-care-grid">
            {careOptions.map((option, index) => {
              const Icon = option.icon;

              return (
                <div className="pp-location-care-item" key={option.title}>
                  <div className="pp-location-care-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h4>{option.title}</h4>
                    <p>{option.subtitle}</p>
                  </div>

                  <span className="pp-location-care-number">
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STRIP */}

        <div className="pp-locations-bottom">
          <span>YOUR HEALTH. YOUR JOURNEY. OUR SUPPORT.</span>
          <MapPin size={17} />
          <span>LET'S GET YOU MOVING.</span>
        </div>

      </div>
    </section>
  );
}

export default Locations;
