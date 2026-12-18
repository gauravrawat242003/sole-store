
export function calculatePrice(bag, coupon = null) {
  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalMRP = bag.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;

  let couponDiscount = 0;

  if (coupon && subtotal >= coupon.minOrder) {
    if (coupon.type === "flat") {
      couponDiscount = Math.min(coupon.value, subtotal);
    } else {
      couponDiscount = Math.min(
        (subtotal * coupon.value) / 100,
        coupon.maxDiscount
      );
    }
  }

  const discountedSubtotal = subtotal - couponDiscount;

  const delivery = discountedSubtotal >= 999 ? 0 : 49;

  const total = discountedSubtotal + delivery;

  return {
    subtotal,
    totalMRP,
    productDiscount,
    couponDiscount,
    delivery,
    total,
    totalSavings: productDiscount + couponDiscount
  };
}
