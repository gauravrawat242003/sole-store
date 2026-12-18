
function PriceSummary({ bag }) {
  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalMRP = bag.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const savings = totalMRP - subtotal;

  const delivery = subtotal >= 999 ? 0 : 49;

  const total = subtotal + delivery;

  return (
    <div className="price-summary">
      <p className="summary-heading">PRICE DETAILS</p>

      <div className="summary-row">
        <span>Price ({bag.reduce((n, item) => n + item.quantity, 0)} items)</span>
        <span>₹{totalMRP.toLocaleString("en-IN")}</span>
      </div>

      <div className="summary-row">
        <span>Product discount</span>
        <span className="saving-text">
          -₹{savings.toLocaleString("en-IN")}
        </span>
      </div>

      <div className="summary-row">
        <span>Delivery charges</span>
        <span>
          {delivery === 0
            ? "FREE"
            : `₹${delivery}`}
        </span>
      </div>

      <div className="summary-divider" />

      <div className="summary-row total-row">
        <strong>Total amount</strong>
        <strong>₹{total.toLocaleString("en-IN")}</strong>
      </div>

      {savings > 0 && (
        <p className="total-savings">
          You save ₹{savings.toLocaleString("en-IN")} on this order.
        </p>
      )}

      <p className="delivery-note">
        {delivery === 0
          ? "You've unlocked free delivery!"
          : `Add ₹${(999 - subtotal).toLocaleString("en-IN")} more for free delivery.`}
      </p>
    </div>
  );
}

export default PriceSummary;
