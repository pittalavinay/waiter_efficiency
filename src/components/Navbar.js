import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <div
        className={`overlay ${menuOpen ? "overlay-show" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
        tabIndex={-1}
      ></div>

      <nav className="navbar" role="navigation" aria-label="Primary">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo" aria-label="Homepage - WaiterPro">
            WaiterPro <span aria-hidden="true">🍽️</span>
          </Link>

          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="primary-navigation"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          <ul
            id="primary-navigation"
            className={`nav-links ${menuOpen ? "active" : ""}`}
            role="menu"
          >
            <li role="none">
              <Link
                to="/"
                className={`nav-link ${location.pathname === "/" ? "active-link" : ""}`}
                role="menuitem"
                tabIndex={menuOpen || window.innerWidth > 768 ? 0 : -1}
              >
                Menu
              </Link>
            </li>
            <li role="none">
              <Link
                to="/cart"
                className={`nav-link cart-link ${
                  location.pathname === "/cart" ? "active-link" : ""
                }`}
                aria-label={`Cart with ${cartCount} item${cartCount !== 1 ? "s" : ""}`}
                role="menuitem"
                tabIndex={menuOpen || window.innerWidth > 768 ? 0 : -1}
              >
                Cart
                {cartCount > 0 && (
                  <span className="cart-count" aria-live="polite">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
