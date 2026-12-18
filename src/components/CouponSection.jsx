
import { useState } from "react";
import { Tag, CheckCircle, XCircle, X } from "lucide-react";
import { coupons } from "../data/coupons";

function CouponSection({ subtotal, appliedCoupon, onApply, onRemove }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  function handleApply() {
    const enteredCode = code.trim().toUpperCase();

    if (!enteredCode) {
      setMessage("Please enter a coupon code.");
      return;
    }

    const selectedCoupon = coupons.find(
      (coupon) => coupon.code === enteredCode
    );

    if (!selectedCoupon) {
      setMessage("Invalid coupon code.");
      return;
    }

    if (subtotal < selectedCoupon.minOrder) {
      setMessage(
        `Add ₹${(selectedCoupon.minOrder - subtotal).toLocaleString("en-IN")} more to use this coupon.`
      );
      return;
    }

    onApply(selectedCoupon);
    setMessage("");
    setCode("");
  }

  return (
    <div className="coupon-section">
      <div className="coupon-heading">
        <Tag size={18} />
        <h3>Apply Coupon</h3>
      </div>

      {appliedCoupon ? (
        <div className="applied-coupon">
          <div>
            <CheckCircle size={18} color="#468366" />

            <div>
              <strong>{appliedCoupon.code}</strong>
              <p>Coupon successfully applied!</p>
            </div>
          </div>

          <button
            onClick={onRemove}
            aria-label="Remove coupon"
          >
            <X size={17} />
            Remove
          </button>
        </div>
      ) : (
        <>
          <div className="coupon-input-row">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setMessage("");
              }}
            />

            <button onClick={handleApply}>
              APPLY
            </button>
          </div>

          {message && (
            <p className="coupon-message">
              <XCircle size={14} />
              {message}
            </p>
          )}
        </>
      )}

      <div className="available-coupons">
        <p>AVAILABLE OFFERS</p>

        {coupons.map((coupon) => (
          <div className="available-coupon" key={coupon.code}>
            <div>
              <strong>{coupon.code}</strong>
              <p>{coupon.description}</p>
              <span>
                Minimum order ₹{coupon.minOrder.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              disabled={Boolean(appliedCoupon)}
              onClick={() => {
                setCode(coupon.code);
                setMessage("");

                if (subtotal < coupon.minOrder) {
                  setMessage(
                    `Add ₹${(coupon.minOrder - subtotal).toLocaleString("en-IN")} more to use this coupon.`
                  );
                  return;
                }

                onApply(coupon);
                setCode("");
              }}
            >
              APPLY
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CouponSection;
