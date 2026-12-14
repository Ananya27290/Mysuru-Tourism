import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import {
  cityStats,
  cityPillars,
  historyTimeline,
  visitorEssentials
} from "../data/aboutData";
import "./About.css";

function About() {
  const [activeEraIndex, setActiveEraIndex] = useState(0);

  return (
    <main className="about-page">
      {/* 1. HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span>THE CITY OF PALACES</span>
          <h1>Discover the Heritage of Mysuru</h1>
          <p>
            A timeless royal city in southern Karnataka where Indo-Saracenic
            palaces, living traditions, and tree-lined boulevards come together.
          </p>
        </div>
      </section>

      {/* 2. MYSURU AT A GLANCE STATS BAR */}
      <section className="about-stats-bar">
        {cityStats.map((stat) => (
          <div className="about-stat-item" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      {/* 3. INTRODUCTION STORY */}
      <section className="about-introduction">
        <div className="about-intro-image">
          <img
            src="/images/downloadss.jpg"
            alt="Mysuru Palace Royal Architecture"
          />
        </div>


        <div className="about-intro-content">
          <span className="about-eyebrow">A CITY WITH A STORY</span>
          <h2>More than a destination, a living heritage.</h2>
          <p>
            Nestled at the foothills of Chamundi Hill in Karnataka, Mysuru is
            one of India’s most celebrated heritage cities. Named after
            Mahishasura from ancient mythology, the city rose to prominence as
            the capital of the Kingdom of Mysore.
          </p>
          <p>
            Unlike cities where history sits behind glass, Mysuru’s past lives
            on in its morning flower markets, classical music sabhas, silk
            looms, and Sunday evening palace illuminations.
          </p>
          <Link to="/destinations" className="about-text-link">
            Explore iconic landmarks <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* 4. THREE PILLARS OF MYSURU */}
      <section className="about-highlights">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHAT DEFINES MYSURU</span>
          <h2>Its identity, through the years</h2>
        </div>

        <div className="about-highlights-grid">
          {cityPillars.map((item) => {
            const Icon = item.icon;

            return (
              <article className="about-highlight-card" key={item.title}>
                <span className="about-card-number">{item.number}</span>
                <Icon size={29} strokeWidth={1.5} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to={item.linkTo} className="about-card-link">
                  {item.linkText} <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. INTERACTIVE HISTORICAL TIMELINE */}
      <section className="about-timeline-section">
        <div className="about-section-heading">
          <span className="about-eyebrow">THROUGH THE CENTURIES</span>
          <h2>Key Milestones in Mysuru’s History</h2>
        </div>

        <div className="about-era-tabs">
          {historyTimeline.map((item, idx) => (
            <button
              key={item.era}
              type="button"
              className={`era-tab-btn ${
                activeEraIndex === idx ? "active" : ""
              }`}
              onClick={() => setActiveEraIndex(idx)}
            >
              {item.era}
            </button>
          ))}
        </div>

        <div className="about-era-display">
          <span className="era-badge">
            {historyTimeline[activeEraIndex].era}
          </span>
          <h3>{historyTimeline[activeEraIndex].title}</h3>
          <p>{historyTimeline[activeEraIndex].detail}</p>
        </div>
      </section>

      {/* 6. MYSURU DASARA SPOTLIGHT */}
      <section className="about-dasara">
        <div className="about-dasara-image">
          <img
            src="/images/imagess.jpg"
            alt="Mysuru Palace Illuminated During Dasara"
          />
        </div>
        <div className="about-dasara-content">
          <span className="about-eyebrow">NADA HABBA • STATE FESTIVAL</span>
          <h2>Mysuru Dasara</h2>
          <p>
            Celebrated for over 400 years, Mysuru Dasara is Karnataka’s grand
            10-day royal festival. Every evening, nearly 100,000 golden bulbs
            illuminate Mysuru Palace, culminating in the majestic Vijayadashami
            Jamboo Savari procession.
          </p>
          <div className="about-dasara-links">
            <Link to="/culture" className="about-text-link">
              Discover culture & traditions <ArrowRight size={17} />
            </Link>
            <Link to="/experiences" className="about-text-link">
              Explore local experiences <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. LOCATION & VISITOR ESSENTIALS */}
      <section className="about-location">
        <MapPin size={26} />
        <span>LOCATED IN KARNATAKA, INDIA</span>
        <h2>Mysuru — a heritage city with a modern spirit.</h2>
        <p>
          Celebrated across India for its clean avenues, green parks,
          traditional markets, and warm hospitality.
        </p>

        <div className="about-essentials-grid">
          {visitorEssentials.map((item) => {
            const Icon = item.icon;
            return (
              <div className="about-essential-card" key={item.title}>
                <Icon size={22} />
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="about-ending">
        <span>EXPLORE. EXPERIENCE. DISCOVER.</span>
        <h2>Let Mysuru tell you its story.</h2>
        <Link to="/destinations" className="about-button">
          Discover Destinations <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default About;
