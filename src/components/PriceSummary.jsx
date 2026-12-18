
import { calculatePrice } from "../utils/calculations";

function PriceSummary({ bag, coupon }) {
  const {
    subtotal,
    totalMRP,
    productDiscount,
    couponDiscount,
    delivery,
    total,
    totalSavings
  } = calculatePrice(bag, coupon);

  const itemCount = bag.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <div className="price-summary">
      <p className="summary-heading">PRICE DETAILS</p>

      <div className="summary-row">
        <span>Price ({itemCount} items)</span>
        <span>₹{totalMRP.toLocaleString("en-IN")}</span>
      </div>

      <div className="summary-row">
        <span>Product discount</span>
        <span className="saving-text">
          -₹{productDiscount.toLocaleString("en-IN")}
        </span>
      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toLocaleString("en-IN")}</span>
      </div>

      {coupon && couponDiscount > 0 && (
        <div className="summary-row">
          <span>Coupon ({coupon.code})</span>
          <span className="saving-text">
            -₹{couponDiscount.toLocaleString("en-IN", {
              maximumFractionDigits: 2
            })}
          </span>
        </div>
      )}

      <div className="summary-row">
        <span>Delivery charges</span>
        <span>
          {delivery === 0 ? "FREE" : `₹${delivery}`}
        </span>
      </div>

      <div className="summary-divider" />

      <div className="summary-row total-row">
        <strong>Total amount</strong>
        <strong>
          ₹{total.toLocaleString("en-IN", {
            maximumFractionDigits: 2
          })}
        </strong>
      </div>

      {totalSavings > 0 && (
        <p className="total-savings">
          You save ₹{totalSavings.toLocaleString("en-IN", {
            maximumFractionDigits: 2
          })} on this order!
        </p>
      )}

      <p className="delivery-note">
        {delivery === 0
          ? "You've unlocked free delivery!"
          : `Add ₹${(999 - (subtotal - couponDiscount)).toLocaleString("en-IN")} more for free delivery.`}
      </p>
    </div>
  );
}

export default PriceSummary;
