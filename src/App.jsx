
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Bag from "./pages/Bag";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

import { products } from "./data/products";

function App() {
  const [bag, setBag] = useState(() => {
    try {
      const savedBag = localStorage.getItem("sole-theory-bag");
      return savedBag ? JSON.parse(savedBag) : [];
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState(() => {
    try {
      const savedCoupon = localStorage.getItem("sole-theory-coupon");
      return savedCoupon ? JSON.parse(savedCoupon) : null;
    } catch {
      return null;
    }
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState("products");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem("sole-theory-bag", JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem(
        "sole-theory-coupon",
        JSON.stringify(coupon)
      );
    } else {
      localStorage.removeItem("sole-theory-coupon");
    }
  }, [coupon]);

  useEffect(() => {
    const subtotal = bag.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    if (coupon && (bag.length === 0 || subtotal < coupon.minOrder)) {
      setCoupon(null);
    }
  }, [bag, coupon]);

  const categories = ["All", "Running", "Lifestyle", "Casual"];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  function handleAddToBag(product, size) {
    setBag((prevBag) => {
      const existingItem = prevBag.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existingItem) {
        return prevBag.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevBag,
        {
          ...product,
          size,
          quantity: 1,
        },
      ];
    });
  }

  function handleUpdateQuantity(id, size, change) {
    setBag((prevBag) =>
      prevBag
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(id, size) {
    setBag((prevBag) =>
      prevBag.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  }

  function handleApplyCoupon(selectedCoupon) {
    setCoupon(selectedCoupon);
  }

  function handleRemoveCoupon() {
    setCoupon(null);
  }

  function handlePlaceOrder(orderDetails) {
    const completedOrder = {
      ...orderDetails,
      orderId: `ST-${Date.now()}`,
    };

    setOrder(completedOrder);

    localStorage.setItem(
      "sole-theory-last-order",
      JSON.stringify(completedOrder)
    );

    setBag([]);
    setCoupon(null);
    setCurrentPage("success");
  }

  const bagCount = bag.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar
        bagCount={bagCount}
        currentPage={currentPage}
        onBagClick={() => setCurrentPage("bag")}
      />

      {currentPage === "products" && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">
                THE NEW EVERYDAY COLLECTION
              </p>

              <h1>
                Find your
                <br />
                <span>own pace.</span>
              </h1>

              <p className="hero-description">
                Thoughtfully designed footwear for wherever
                life takes you. Comfort meets everyday style.
              </p>

              <a href="#collection" className="hero-button">
                Explore Collection
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1100"
                alt="Featured sneaker collection"
              />
              <span className="image-caption">
                DESIGNED FOR EVERY DAY.
              </span>
            </div>
          </section>

          <section className="collection" id="collection">
            <div className="section-heading">
              <div>
                <p className="eyebrow">CURATED FOR YOU</p>
                <h2>
                  Our Collection<span>.</span>
                </h2>
              </div>

              <p className="collection-count">
                {filteredProducts.length} PRODUCTS
              </p>
            </div>

            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={
                    activeCategory === category
                      ? "filter-button active"
                      : "filter-button"
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToBag={handleAddToBag}
                />
              ))}
            </div>
          </section>

          <section className="brand-note" id="about">
            <p>LESS NOISE. MORE MOVEMENT.</p>
            <h2>
              Made to move.
              <br />
              Made to last.
            </h2>
          </section>
        </main>
      )}

      {currentPage === "bag" && (
        <Bag
          bag={bag}
          coupon={coupon}
          onApplyCoupon={handleApplyCoupon}
          onRemoveCoupon={handleRemoveCoupon}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemoveItem}
          onContinueShopping={() => setCurrentPage("products")}
          onCheckout={() => setCurrentPage("checkout")}
        />
      )}

      {currentPage === "checkout" && (
        <Checkout
          bag={bag}
          coupon={coupon}
          onBack={() => setCurrentPage("bag")}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {currentPage === "success" && (
        <Success
          order={order}
          onContinueShopping={() => setCurrentPage("products")}
        />
      )}

      <footer className="footer">
        <div className="footer-brand">SOLE THEORY.</div>
        <p>Made with ❤️ by Gaurav Rawat</p>
        <span>© 2026 SOLE THEORY. ALL RIGHTS RESERVED.</span>
      </footer>
    </>
  );
}

export default App;
