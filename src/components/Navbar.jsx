import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, X, Crown } from "lucide-react";
import { navLinks } from "../data/navLinks";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu and search bar automatically when route changes
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Focus input when search bar opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (trimmed) {
      navigate(`/destinations?search=${encodeURIComponent(trimmed)}`);
      setSearchText("");
      setSearchOpen(false);
    } else {
      navigate("/destinations");
      setSearchOpen(false);
    }
  };

  return (
    <header className="site-header">
      <div className="header-container">
        {/* 1. BRAND LOGO */}
        <Link to="/" className="brand">
          <span className="brand-title-row">
            <Crown size={18} className="brand-crown" />
            <span className="brand-name">MYSURU</span>
          </span>
          <span className="brand-subtitle">Explore the Royal City</span>
        </Link>

        {/* 2. DESKTOP NAVIGATION LINKS */}
        <nav className="main-nav" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* 3. RIGHT ACTION BUTTONS */}
        <div className="header-actions">
          <button
            type="button"
            className={`search-button ${searchOpen ? "active" : ""}`}
            aria-label={searchOpen ? "Close search" : "Open search"}
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMenuOpen(false);
            }}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <Link to="/destinations" className="nav-cta-btn">
            Explore Places
          </Link>

          <button
            type="button"
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* 4. EXPANDABLE GLOBAL SEARCH BAR */}
      {searchOpen && (
        <div className="nav-search-bar">
          <form className="nav-search-form" onSubmit={handleSearchSubmit}>
            <Search size={18} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Mysore Palace, Chamundi Hills, lakes, gardens..."
              aria-label="Global destination search"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      )}

      {/* 5. MOBILE NAVIGATION DRAWER */}
      {menuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
