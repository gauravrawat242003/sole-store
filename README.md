# SOLE THEORY. 👟

A modern, responsive sneaker e-commerce storefront built using React and Vite. SOLE THEORY provides a clean shopping experience with product browsing, shopping bag management, coupon discounts, and a checkout flow.

## 🚀 Features

- **Product Catalogue:** Browse 12 sneaker products across Running, Lifestyle, and Casual categories.
- **Category Filtering:** Filter products based on category.
- **Product Selection:** Select shoe sizes before adding products to the bag.
- **Shopping Bag:** Add, remove, and update product quantities.
- **Coupon System:** Apply promotional coupons with minimum-order validation.
- **Price Calculation:** Automatic calculation of product discounts, coupon discounts, delivery charges, and final totals.
- **Persistent Storage:** Shopping bag and coupon information are maintained using localStorage.
- **Checkout:** Customer details, delivery address, and payment method selection.
- **Order Confirmation:** Generate an order ID and display order details after checkout.
- **Responsive Design:** Mobile-friendly layout with a responsive navigation menu.

## 🛠️ Tech Stack

- React.js
- JavaScript
- Vite
- CSS3
- Lucide React
- Browser localStorage

## 📁 Project Structure

```text
sole-store/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── BagItem.jsx
│   │   ├── PriceSummary.jsx
│   │   └── CouponSection.jsx
│   ├── data/
│   │   ├── products.js
│   │   └── coupons.js
│   ├── pages/
│   │   ├── Bag.jsx
│   │   ├── Checkout.jsx
│   │   └── Success.jsx
│   ├── utils/
│   │   └── calculations.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/gauravrawat242003/sole-store
```

### 2. Navigate to the project

```bash
cd sole-store
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 💡 Key Implementation Details

### Shopping Bag Management

React useState manages the shopping bag. Products are identified using their product ID and selected size, allowing the same sneaker in different sizes to be stored separately.

### Data Persistence

Browser localStorage maintains the shopping bag and applied coupon across page refreshes.

### Coupon Validation

Coupons are validated against their code and minimum order requirements. The discount is calculated according to the coupon type and maximum discount limit.

### Price Calculation

A reusable calculation utility handles subtotal, product discounts, coupon discounts, delivery charges, and final payable amount.

## 💳 Payment Information

This project demonstrates a frontend checkout experience. Cash on Delivery and online payment are simulated options. No real payment gateway or transaction processing is connected.

## 🔮 Future Improvements

- Backend integration using Node.js and Express.
- MongoDB database for products, users, and orders.
- User authentication and order history.
- Real payment gateway integration.
- Product search and sorting.
- Admin dashboard for product management.

## 👨‍💻 Author

**Gaurav Rawat**

GitHub:https://github.com/gauravrawat242003

---

Made with ❤️ using React.
