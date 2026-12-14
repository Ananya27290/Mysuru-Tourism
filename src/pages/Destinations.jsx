
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, MapPin } from "lucide-react";
import destinations from "../data/Destinations_data";
import "./Destinations.css";

function Destinations() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Palaces",
    "Temples",
    "Gardens",
    "Museums",
    "lakes",
    "Wildlife",
    "landmarks",
    "Outskirts",
    "Family & Fun",
    "Malls",
  ];

  const filteredPlaces = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="places-page">
      <section className="places-heading">
        <p className="eyebrow">EXPLORE THE ROYAL CITY</p>
        <h1>Places to Visit in Mysuru</h1>
        <p>
          Discover historic landmarks, beautiful gardens,
          spiritual destinations and natural attractions.
        </p>
      </section>

      <section className="places-controls">
        <div className="places-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search for a place or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="places-results">
        <p className="results-count">
          Showing {filteredPlaces.length} places
        </p>

        {filteredPlaces.length > 0 ? (
          <div className="places-grid">
            {filteredPlaces.map((place) => (
              <article className="place-card" key={place.id}>
                <Link to={`/destinations/${place.id}`} className="place-image">
                  <img src={place.image} alt={place.name} />
                </Link>

                <div className="place-card-content">
                  <span className="place-category">{place.category}</span>
                  <h2>{place.name}</h2>

                  <p className="place-location">
                    <MapPin size={14} />
                    {place.location}
                  </p>

                  <p className="place-description">
                    {place.shortDescription}
                  </p>

                  <Link
                    to={`/destinations/${place.id}`}
                    className="place-link"
                  >
                    View details <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-places">
            <h2>No places found</h2>
            <p>Try another search term or select a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Destinations;
