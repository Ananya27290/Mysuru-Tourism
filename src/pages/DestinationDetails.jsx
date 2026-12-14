import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Ticket,
  Calendar,
  ExternalLink,
  Share2,
  Check,
  Sparkles,
  Info
} from "lucide-react";
import destinations from "../data/Destinations_data";
import {
  getDestinationById,
  getRelatedDestinations,
  buildGoogleMapsUrl
} from "../data/destinationDetailsHelpers";
import "./DestinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const place = getDestinationById(destinations, id);
  const relatedPlaces = getRelatedDestinations(destinations, place, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCopied(false);
  }, [id]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${place.name} | Mysuru Tourism`,
          text: place.shortDescription,
          url: shareUrl
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // User cancelled share dialog
    }
  };

  // Fallback if invalid destination ID
  if (!place) {
    return (
      <main className="details-not-found">
        <h1>Destination Not Found</h1>
        <p>
          We couldn&apos;t find the landmark you&apos;re looking for. Explore all
          places across Mysuru below.
        </p>
        <Link to="/destinations" className="details-primary-btn">
          <ArrowLeft size={16} /> Back to All Destinations
        </Link>
      </main>
    );
  }

  const highlights = place.highlights || [
    `Explore the heritage and atmosphere of ${place.name}`,
    `Located in ${place.location || "Mysuru"}, easy to combine with nearby sights`,
    "Ideal for photography, cultural discovery, and family visits"
  ];

  return (
    <main className="destination-details-page">
      {/* 1. BREADCRUMB & TOP ACTION BAR */}
      <div className="details-topbar">
        <Link to="/destinations" className="details-back-link">
          <ArrowLeft size={17} /> Back to Destinations
        </Link>

        <button
          type="button"
          className="details-share-btn"
          onClick={handleShare}
        >
          {copied ? (
            <>
              <Check size={16} /> Link Copied
            </>
          ) : (
            <>
              <Share2 size={16} /> Share Place
            </>
          )}
        </button>
      </div>

      {/* 2. HERO BANNER */}
      <section className="details-hero">
        <div className="details-hero-image">
          <img src={place.image} alt={place.name} />
          <span className="details-category-badge">{place.category}</span>
        </div>

        <div className="details-hero-info">
          <p className="eyebrow">MYSURU HERITAGE & ATTRACTIONS</p>
          <h1>{place.name}</h1>

          <p className="details-location">
            <MapPin size={17} />
            <span>{place.location || "Mysuru, Karnataka"}</span>
          </p>

          <p className="details-lead">
            {place.fullDescription || place.description || place.shortDescription}
          </p>

          <div className="details-hero-actions">
            <a
              href={buildGoogleMapsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              className="details-primary-btn"
            >
              Open in Google Maps <ExternalLink size={16} />
            </a>

            <Link to="/experiences" className="details-secondary-btn">
              Nearby Experiences <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. QUICK VISITOR ESSENTIALS */}
      <section className="details-facts-grid">
        <div className="fact-card">
          <Clock size={21} />
          <div>
            <span>Visiting Hours</span>
            <strong>{place.timings || "9:00 AM – 6:00 PM"}</strong>
          </div>
        </div>

        <div className="fact-card">
          <Ticket size={21} />
          <div>
            <span>Entry Fee</span>
            <strong>{place.entryFee || "Nominal / Free Entry"}</strong>
          </div>
        </div>

        <div className="fact-card">
          <Calendar size={21} />
          <div>
            <span>Best Time to Visit</span>
            <strong>{place.bestTime || "Morning or Late Afternoon"}</strong>
          </div>
        </div>

        <div className="fact-card">
          <MapPin size={21} />
          <div>
            <span>Area / Vicinity</span>
            <strong>{place.location || "Central Mysuru"}</strong>
          </div>
        </div>
      </section>

      {/* 4. STORY, HIGHLIGHTS & VISITOR TIPS */}
      <section className="details-body-grid">
        <div className="details-story-card">
          <h2>About {place.name}</h2>
          <p>
            {place.description ||
              place.fullDescription ||
              place.shortDescription}
          </p>
          {place.history && <p>{place.history}</p>}

          <h3>
            <Sparkles size={18} /> What to Expect & Highlights
          </h3>
          <ul className="details-highlights-list">
            {highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
                <aside className="details-sidebar">
          {/* Card 1: Visitor Tips */}
          <div className="details-tips-card">
            <h3>
              <Info size={18} /> Visitor Tips
            </h3>
            <ul>
              <li>
                <strong>Plan ahead:</strong> Arrive early on weekends and during
                Mysuru Dasara to avoid crowds.
              </li>
              <li>
                <strong>Footwear &amp; Dress:</strong> Modest attire is
                recommended at temples and sacred sites.
              </li>
              <li>
                <strong>Local Transport:</strong> Auto-rickshaws and cabs are
                easily available from Mysuru Junction and KSRTC Suburban Bus
                Stand.
              </li>
            </ul>
          </div>

          {/* Card 2: Location & Quick Actions (fills the empty space below Visitor Tips) */}
          <div className="details-location-card">
            <h3>
              <MapPin size={18} /> Location &amp; Getting There
            </h3>
            <p className="location-card-area">
              {place.location || "Mysuru, Karnataka"}
            </p>
            <p className="location-card-note">
              Well-connected by Mysuru city buses, auto-rickshaws, and app cabs
              from the city centre.
            </p>

            <a
              href={buildGoogleMapsUrl(place)}
              target="_blank"
              rel="noopener noreferrer"
              className="details-primary-btn full-width-btn"
            >
              Get Directions on Google Maps <ExternalLink size={16} />
            </a>
          </div>
        </aside>

      </section>

      {/* 5. RELATED PLACES TO EXPLORE */}
      {relatedPlaces.length > 0 && (
        <section className="details-related-section">
          <div className="details-related-header">
            <div>
              <p className="eyebrow">KEEP EXPLORING MYSURU</p>
              <h2>More Places You Might Enjoy</h2>
            </div>
            <Link to="/destinations" className="details-back-link">
              View all destinations <ArrowRight size={16} />
            </Link>
          </div>

          <div className="details-related-grid">
            {relatedPlaces.map((item) => (
              <article className="related-place-card" key={item.id}>
                <Link to={`/destinations/${item.id}`} className="related-img">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </Link>
                <div className="related-content">
                  <span className="related-cat">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`/destinations/${item.id}`}
                    className="related-link"
                  >
                    Explore <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default DestinationDetails;
