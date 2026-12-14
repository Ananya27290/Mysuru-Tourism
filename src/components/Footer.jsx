import { Link } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Calendar,
  Compass,
  Crown
} from "lucide-react";
import {
  footerExploreLinks,
  footerCategoryLinks,
  footerPopularLandmarks
} from "../data/footerData";
import "./Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        {/* 1. BRAND & LOCATION INFO */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Crown size={20} className="footer-crown" />
            MYSURU<span>.</span>
          </Link>
          <p>
            Discover the royal heritage, 400-year-old Dasara traditions,
            GI-tagged crafts, and serene gardens of Karnataka&apos;s cultural
            capital.
          </p>

          <div className="footer-meta-list">
            <div className="footer-location">
              <MapPin size={15} />
              <span>Mysuru, Karnataka 570001, India</span>
            </div>
            <div className="footer-location">
              <Calendar size={15} />
              <span>Best Season: October – March</span>
            </div>
            <div className="footer-location">
              <Compass size={15} />
              <span>140 km SW of Bengaluru (NH-275)</span>
            </div>
          </div>
        </div>

        {/* 2. QUICK NAVIGATION */}
        <div className="footer-links">
          <h3>Explore</h3>
          {footerExploreLinks.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* 3. FILTERED CATEGORIES */}
        <div className="footer-links">
          <h3>Categories</h3>
          {footerCategoryLinks.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>

        {/* 4. MUST-VISIT LANDMARKS & CTA */}
        <div className="footer-links">
          <h3>Must-Visit</h3>
          {footerPopularLandmarks.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}

          <Link to="/destinations" className="footer-discover">
            Plan Your Visit <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* 5. BOTTOM BAR WITH BACK TO TOP */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Mysuru Tourism Portal. All rights
          reserved.
        </span>

        <div className="footer-bottom-right">
          <span>Celebrating the Royal Heritage of Mysuru</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
