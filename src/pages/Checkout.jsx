
import { useState } from "react";
import { ArrowLeft, MapPin, CreditCard, Truck } from "lucide-react";
import PriceSummary from "../components/PriceSummary";
import { calculatePrice } from "../utils/calculations";

function Checkout({ bag, coupon, onBack, onPlaceOrder }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const orderDetails = {
      customer: formData,
      paymentMethod,
      items: bag,
      coupon,
      total: calculatePrice(bag, coupon).total,
      orderDate: new Date().toISOString(),
    };

    onPlaceOrder(orderDetails);
  }

  return (
    <main className="checkout-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to bag
      </button>

      <div className="checkout-header">
        <p className="eyebrow">ALMOST YOURS</p>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section className="checkout-section">
            <h2>
              <MapPin size={19} />
              Contact details
            </h2>

            <label>
              Full name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </label>

            <div className="checkout-input-grid">
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Phone number
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  required
                />
              </label>
            </div>
          </section>

          <section className="checkout-section">
            <h2>
              <Truck size={19} />
              Delivery address
            </h2>

            <label>
              Street address
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House number, street, area"
                rows="3"
                required
              />
            </label>

            <div className="checkout-input-grid">
              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                />
              </label>

              <label>
                State
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  required
                />
              </label>
            </div>

            <label>
              PIN code
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                required
              />
            </label>
          </section>

          <section className="checkout-section">
            <h2>
              <CreditCard size={19} />
              Payment method
            </h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="online"
                checked={paymentMethod === "online"}
                onChange={() => setPaymentMethod("online")}
              />
              <span>
                <strong>Online Payment</strong>
                <small>Demo option — no real payment will be processed</small>
              </span>
            </label>
          </section>

          <button type="submit" className="place-order-button">
            Place Order
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Order summary</h2>

          <div className="checkout-products">
            {bag.map((item) => (
              <div
                className="checkout-product"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.image} alt={item.name} />

                <div>
                  <strong>{item.name}</strong>
                  <p>Size: UK {item.size} · Qty: {item.quantity}</p>
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <PriceSummary bag={bag} coupon={coupon} />
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
