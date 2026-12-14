import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  X
} from "lucide-react";
import {
  experienceFilters,
  experiencesList,
  dayPlannerTips
} from "../data/experiencesData";
import "./Experiences.css";

function Experiences() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedExp, setSelectedExp] = useState(null);

  const visibleExperiences =
    activeFilter === "All"
      ? experiencesList
      : experiencesList.filter((item) => item.category === activeFilter);

  return (
    <main className="experiences-page">
      {/* 1. HERO SECTION */}
      <section className="experiences-hero">
        <div className="experiences-hero-content">
          <span>BEYOND THE LANDMARKS</span>
          <h1>Experience the Spirit of Mysuru</h1>
          <p>
            From ghee-rich Mysore Pak and bustling 130-year-old flower markets to
            sunrise yoga and royal palace illuminations—discover Mysuru like a
            local.
          </p>
        </div>
      </section>

      {/* 2. INTRO + CATEGORY FILTER PILLS */}
      <section className="experiences-intro">
        <span className="section-eyebrow">CURATED EXPERIENCES</span>
        <h2>There is more to Mysuru than its monuments.</h2>
        <p>
          Filter by what inspires you, or click any experience to see insider
          spots, best timings, and must-try highlights.
        </p>

        <div className="exp-filter-bar" role="tablist">
          {experienceFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`exp-filter-btn ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ALTERNATING EXPERIENCE CARDS */}
      <section className="experiences-list">
        {visibleExperiences.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              className={`experience-card ${
                index % 2 !== 0 ? "experience-reverse" : ""
              }`}
              key={item.number}
            >
              <div
                className="experience-image"
                onClick={() => setSelectedExp(item)}
                style={{ cursor: "pointer" }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="exp-image-badge">{item.badge}</span>
              </div>

              <div className="experience-content">
                <div className="exp-meta-top">
                  <span className="experience-number">{item.number}</span>
                  <span className="experience-category">
                    {item.category.toUpperCase()}
                  </span>
                </div>

                <h2>{item.title}</h2>
                <p>{item.description}</p>

                <div className="exp-quick-info">
                  <span>
                    <MapPin size={15} /> {item.whereToGo}
                  </span>
                  <span>
                    <Clock size={15} /> {item.bestTime}
                  </span>
                </div>

                <div className="exp-card-actions">
                  <button
                    type="button"
                    className="exp-details-btn"
                    onClick={() => setSelectedExp(item)}
                  >
                    Must-Try Highlights <Sparkles size={15} />
                  </button>

                  <Link
                    to={item.destinationLink}
                    className="exp-explore-link"
                  >
                    Explore Spot <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="experience-icon">
                  <Icon size={21} strokeWidth={1.5} />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 4. PERFECT DAY IN MYSURU MINI-ITINERARY */}
      <section className="exp-day-planner">
        <div className="exp-planner-header">
          <span className="section-eyebrow">SUGGESTED FLOW</span>
          <h2>How to Spend a Perfect Cultural Day</h2>
        </div>

        <div className="exp-planner-grid">
          {dayPlannerTips.map((tip) => (
            <div className="exp-planner-card" key={tip.slot}>
              <span className="planner-slot">{tip.slot}</span>
              <h3>{tip.title}</h3>
              <p>{tip.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CLOSING CTA */}
      <section className="experiences-closing">
        <span>THE CITY OF ROYAL HERITAGE</span>
        <h2>Every corner has a story to tell.</h2>
        <p>
          Pair these local experiences with Mysuru’s iconic palaces, temples,
          and gardens.
        </p>
        <div className="exp-closing-buttons">
          <Link to="/destinations" className="experience-button">
            Explore Destinations <ArrowRight size={17} />
          </Link>
          <Link to="/culture" className="experience-button secondary">
            Discover Culture & Traditions <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* 6. INSIDER HIGHLIGHTS MODAL */}
      {selectedExp && (
        <div
          className="exp-modal-backdrop"
          onClick={() => setSelectedExp(null)}
        >
          <div className="exp-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="exp-modal-close"
              onClick={() => setSelectedExp(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <img
              src={selectedExp.image}
              alt={selectedExp.title}
              className="exp-modal-img"
            />

            <div className="exp-modal-body">
              <span className="experience-category">
                {selectedExp.category.toUpperCase()}
              </span>
              <h2>{selectedExp.title}</h2>
              <p>{selectedExp.description}</p>

              <h4>Top Insider Recommendations:</h4>
              <ul className="exp-highlights-list">
                {selectedExp.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-modal-meta">
                <div>
                  <strong>Where to Go:</strong> {selectedExp.whereToGo}
                </div>
                <div>
                  <strong>Best Time:</strong> {selectedExp.bestTime}
                </div>
              </div>

              <Link
                to={selectedExp.destinationLink}
                className="experience-button"
                onClick={() => setSelectedExp(null)}
              >
                Go to Related Page <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Experiences;
