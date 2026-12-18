
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar({ bagCount, currentPage, onBagClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isProductsPage = currentPage === "products";

  function openBag() {
    setMenuOpen(false);
    onBagClick();
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Brand */}
        <a
          href="#"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          SOLE<span>THEORY.</span>
        </a>

        {/* Desktop navigation */}
        {isProductsPage && (
          <nav className="nav-links">
            <a href="#collection">Shop</a>
            <a href="#collection">New Arrivals</a>
            <a href="#about">Our Story</a>
          </nav>
        )}

        {/* Desktop actions */}
        <div className="nav-actions">
          {isProductsPage && (
            <button className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>
          )}

          <button
            className="bag-button"
            onClick={openBag}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={19} />
            <span>Bag ({bagCount})</span>
          </button>
        </div>

        {/* Mobile hamburger - products page only */}
        {isProductsPage && (
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}
      </div>

      {/* Mobile dropdown */}
      {isProductsPage && menuOpen && (
        <div className="mobile-dropdown">
          <a
            href="#collection"
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </a>

          <a
            href="#collection"
            onClick={() => setMenuOpen(false)}
          >
            New Arrivals
          </a>

          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
          >
            Our Story
          </a>

          <button onClick={openBag}>
            <ShoppingBag size={17} />
            Shopping Bag ({bagCount})
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
