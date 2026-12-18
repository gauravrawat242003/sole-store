
import { ShoppingBag, Search, Menu } from "lucide-react";

function Navbar({ bagCount, onBagClick }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="#" className="brand">
          SOLE<span>THEORY.</span>
        </a>

        <nav className="nav-links">
          <a href="#collection">Shop</a>
          <a href="#collection">New Arrivals</a>
          <a href="#about">Our Story</a>
        </nav>

        <div className="nav-actions">
          <button className="icon-button" aria-label="Search">
            <Search size={19} />
          </button>

          <button
            className="bag-button"
            onClick={onBagClick}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={19} />
            <span>Bag ({bagCount})</span>
          </button>
        </div>

        <button className="mobile-menu" aria-label="Menu">
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
