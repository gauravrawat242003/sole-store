
export const coupons = [
  {
    code: "FIRST200",
    type: "flat",
    value: 200,
    minOrder: 999,
    description: "Get ₹200 OFF on your order"
  },
  {
    code: "STYLE15",
    type: "percentage",
    value: 15,
    maxDiscount: 300,
    minOrder: 1499,
    description: "Get 15% OFF up to ₹300"
  },
  {
    code: "RUN10",
    type: "percentage",
    value: 10,
    maxDiscount: 250,
    minOrder: 999,
    description: "Get 10% OFF up to ₹250"
  },
  {
    code: "ELITE300",
    type: "flat",
    value: 300,
    minOrder: 2499,
    description: "Get ₹300 OFF on orders above ₹2499"
  },
  {
    code: "WELCOME100",
    type: "flat",
    value: 100,
    minOrder: 499,
    description: "Get ₹100 OFF on your first order"
  }
];
