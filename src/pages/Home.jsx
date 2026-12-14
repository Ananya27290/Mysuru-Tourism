import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Search } from "lucide-react";
import {
  homeCategories,
  featuredDestinations,
  quickExperiences
} from "../data/homeData";
import "./Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/destinations?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/destinations");
    }
  };

  return (
    <main className="home-page">
      {/* 1. HERO SECTION WITH WORKING SEARCH */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MYSURU • CULTURAL CAPITAL OF KARNATAKA</p>
          <h1>
            A royal city
            <br />
            with timeless stories.
          </h1>
          <p className="hero-description">
            Explore magnificent Indo-Saracenic palaces, 400-year-old traditions,
            serene lakes, and the living heritage of the Wadiyar dynasty.
          </p>

          <form className="hero-search" onSubmit={handleSearchSubmit}>
            <MapPin size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search palaces, temples, lakes, or gardens..."
              aria-label="Search Mysuru destinations"
            />
            <button type="submit">
              <Search size={16} /> Explore
            </button>
          </form>

          <div className="hero-quick-tags">
            <span>Popular:</span>
            <Link to="/destinations/mysore-palace">Mysore Palace</Link>
            <Link to="/destinations/chamundi-hills">Chamundi Hills</Link>
            <Link to="/culture">Mysuru Dasara</Link>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY NAVIGATION BAR */}
      <section className="category-section">
        <div className="category-list">
          {homeCategories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                to={`/destinations?category=${encodeURIComponent(category.name)}`}
                className="category-item"
                key={category.name}
              >
                <span className="category-icon">
                  <Icon size={23} />
                </span>
                <span>{category.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. MUST-VISIT DESTINATIONS GRID */}
      <section className="destination-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DISCOVER THE CITY</p>
            <h2>Must-Visit Landmarks in Mysuru</h2>
            <p>
              Iconic palaces, sacred hills, and lush gardens that define the
              royal city.
            </p>
          </div>

          <Link to="/destinations" className="text-link">
            Explore all places <ArrowRight size={17} />
          </Link>
        </div>

        <div className="destination-grid">
          {featuredDestinations.map((place) => (
            <article className="destination-card" key={place.id}>
              <div className="destination-img-wrap">
                <img src={place.image} alt={place.name} loading="lazy" />
                <span className="destination-timing">
                  <Clock size={12} /> {place.timing}
                </span>
              </div>

              <div className="destination-info">
                <span className="destination-category">{place.category}</span>
                <h3>{place.name}</h3>
                <p>{place.description}</p>
                <Link
                  to={`/destinations/${place.id}`}
                  aria-label={`Explore ${place.name}`}
                >
                  Explore <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. QUICK EXPERIENCES STRIP */}
      <section className="home-experiences-strip">
        <div className="home-exp-grid">
          {quickExperiences.map((item) => {
            const Icon = item.icon;
            return (
              <Link to={item.link} className="home-exp-card" key={item.title}>
                <span className="home-exp-icon">
                  <Icon size={22} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <ArrowRight size={18} className="home-exp-arrow" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. HERITAGE & CULTURE SPOTLIGHT */}
      <section className="heritage-section">
        <div>
          <p className="eyebrow">CULTURE & HERITAGE</p>
          <h2>Traditions that make Mysuru special</h2>
          <p>
            From the grandeur of Mysuru Dasara and 97,000 palace lights to
            GI-tagged Mysore silk, sandalwood carvings, and Ashtanga yoga—step
            into Karnataka’s living cultural capital.
          </p>
          <div className="heritage-cta-group">
            <Link to="/culture" className="text-link">
              Discover our heritage <ArrowRight size={17} />
            </Link>
            <Link to="/experiences" className="text-link">
              Curated local experiences <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
