import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  MapPin,
  Sparkles,
  Calendar,
  Award,
  X
} from "lucide-react";
import {
  cultureCategories,
  dasaraHighlights,
  traditions,
  culinarySpecialties
} from "../data/cultureData";
import "./Culture.css";

function Culture() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState(null);

  const filteredTraditions =
    selectedCategory === "All"
      ? traditions
      : traditions.filter((item) => item.category === selectedCategory);

  return (
    <main className="culture-page">
      {/* 1. HERO INTRO */}
      <section className="culture-intro">
        <p className="eyebrow">THE CULTURAL CAPITAL OF KARNATAKA</p>
        <h1>Culture, Traditions & Royal Heritage</h1>
        <p>
          Beyond its palaces and gardens, Mysuru is a living tapestry of
          400-year-old royal festivals, GI-tagged handicrafts, classical music,
          Ashtanga yoga, and timeless culinary traditions.
        </p>

        <div className="culture-stats">
          <div className="stat-pill">
            <strong>400+ Years</strong>
            <span>Dasara Tradition</span>
          </div>
          <div className="stat-pill">
            <strong>5+ Crafts</strong>
            <span>GI-Tagged Heritage</span>
          </div>
          <div className="stat-pill">
            <strong>Global Hub</strong>
            <span>Ashtanga Yoga & Arts</span>
          </div>
        </div>
      </section>

      {/* 2. FEATURED DASARA SECTION WITH TIMELINE */}
      <section className="culture-feature">
        <div className="culture-feature-image">
          <img
            src="/images/images2.jpg"
            alt="Mysuru Dasara Royal Celebration"
          />
        </div>

        <div className="culture-feature-content">
          <span className="culture-label">
            <Calendar size={14} /> NADA HABBA • STATE FESTIVAL
          </span>
          <h2>The Grandeur of Mysuru Dasara</h2>
          <p>
            Celebrated continuously since 1610, Mysuru Dasara honors Goddess
            Chamundeshwari’s triumph over Mahishasura. For ten days every
            autumn, the city comes alive with classical concerts, folk
            processions, and 97,000 glowing palace bulbs.
          </p>

          <div className="dasara-timeline">
            {dasaraHighlights.map((step) => (
              <div className="timeline-item" key={step.day}>
                <span className="timeline-day">{step.day}</span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TRADITIONS & GI-TAGGED CRAFTS */}
      <section className="traditions-section">
        <div className="culture-section-heading">
          <p className="eyebrow">EXPLORE LIVING HERITAGE</p>
          <h2>Traditions & Crafts that Define Mysuru</h2>
          <p>
            Filter by category or click any card to read its origin story and
            find where to experience it in the city.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="culture-filter-bar" role="tablist">
          {cultureCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${
                selectedCategory === cat ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="traditions-grid">
          {filteredTraditions.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="tradition-card"
                key={item.id}
                onClick={() => setActiveItem(item)}
              >
                <div className="tradition-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="tradition-badge">
                    <Award size={13} /> {item.badge}
                  </span>
                </div>

                <div className="tradition-content">
                  <span className="tradition-category">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDesc}</p>

                  <div className="tradition-location">
                    <MapPin size={14} />
                    <span>{item.whereToExperience}</span>
                  </div>

                  <div className="tradition-footer">
                    <span className="tradition-icon">
                      <Icon size={18} />
                    </span>
                    <span className="read-more-link">
                      Read full story <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. CULINARY SPOTLIGHT */}
      <section className="culinary-section">
        <div className="culture-section-heading">
          <p className="eyebrow">TASTE OF MYSURU</p>
          <h2>Iconic Flavours Born in Mysuru</h2>
        </div>

        <div className="culinary-grid">
          {culinarySpecialties.map((dish) => (
            <div className="culinary-card" key={dish.name}>
              <span className="culinary-tag">{dish.type}</span>
              <h3>{dish.name}</h3>
              <p className="culinary-origin">Origin: {dish.origin}</p>
              <p>{dish.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WADIYAR ROYAL LEGACY */}
      <section className="royal-history">
        <div className="royal-history-content">
          <p className="eyebrow">PATRONS OF ART & PROGRESS</p>
          <h2>The Wadiyar Dynasty’s Cultural Legacy</h2>
          <p>
            For over five centuries, the Wadiyar rulers shaped Mysuru into a
            beacon of art, music, architecture, and progressive governance.
            Under visionary monarchs like Maharaja Nalwadi Krishnaraja Wadiyar
            IV, Mysuru pioneered hydro-electric power, public universities,
            silk weaving factories, and classical music academies.
          </p>
          <Link to="/destinations" className="culture-cta-btn">
            Explore Mysuru Landmarks <ArrowRight size={17} />
          </Link>
        </div>

        <div className="royal-history-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrhQHD7qhXTyVEQB5_l5LrS_tidL4OLFW1onRuSOsi4Q&s=10"
            alt="Mysuru Palace Royal Architecture"
          />
        </div>
      </section>

      {/* 6. DETAIL MODAL WHEN A CARD IS CLICKED */}
      {activeItem && (
        <div
          className="culture-modal-backdrop"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="culture-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActiveItem(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="modal-hero-img"
            />

            <div className="modal-body">
              <span className="tradition-badge inline">
                <Sparkles size={13} /> {activeItem.badge}
              </span>
              <h2>{activeItem.title}</h2>
              <p className="modal-story">{activeItem.fullStory}</p>

              <div className="modal-where">
                <MapPin size={16} />
                <div>
                  <strong>Where to Experience:</strong>
                  <span>{activeItem.whereToExperience}</span>
                </div>
              </div>

              {activeItem.destinationLink && (
                <Link
                  to={activeItem.destinationLink}
                  className="culture-cta-btn"
                  onClick={() => setActiveItem(null)}
                >
                  View Place Details <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Culture;
