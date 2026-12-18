
import { ArrowLeft, ShoppingBag } from "lucide-react";

import BagItem from "../components/BagItem";
import PriceSummary from "../components/PriceSummary";
import CouponSection from "../components/CouponSection";
import { calculatePrice } from "../utils/calculations";

function Bag({
  bag,
  coupon,
  onApplyCoupon,
  onRemoveCoupon,
  onUpdateQuantity,
  onRemove,
  onContinueShopping,
  onCheckout
}) {
  if (bag.length === 0) {
    return (
      <section className="empty-bag">
        <ShoppingBag size={55} strokeWidth={1} />

        <h2>Your bag is feeling lonely.</h2>

        <p>
          Looks like you haven't added anything to your bag yet.
          Let's find something you'll love.
        </p>

        <button
          className="continue-button"
          onClick={onContinueShopping}
        >
          Explore Collection
        </button>
      </section>
    );
  }

  const { subtotal } = calculatePrice(bag);

  return (
    <main className="bag-page">
      <button
        className="back-button"
        onClick={onContinueShopping}
      >
        <ArrowLeft size={16} />
        Continue shopping
      </button>

      <div className="bag-heading">
        <div>
          <p className="eyebrow">YOUR SELECTION</p>
          <h1>Shopping Bag<span>.</span></h1>
        </div>

        <p>
          {bag.reduce((total, item) => total + item.quantity, 0)} ITEMS
        </p>
      </div>

      <div className="bag-layout">
        <section className="bag-products">
          {bag.map((item) => (
            <BagItem
              key={`${item.id}-${item.size}`}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemove={onRemove}
            />
          ))}
        </section>

        <aside className="bag-sidebar">
          <CouponSection
            subtotal={subtotal}
            appliedCoupon={coupon}
            onApply={onApplyCoupon}
            onRemove={onRemoveCoupon}
          />

          <PriceSummary bag={bag} coupon={coupon} />

          <button
            className="checkout-button"
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>

          <p className="secure-note">
            Secure checkout · Easy returns
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Bag;
