
import { CheckCircle, Package, ArrowRight } from "lucide-react";

function Success({ order, onContinueShopping }) {
  if (!order) {
    return (
      <main className="success-page">
        <h1>No order found.</h1>
        <button onClick={onContinueShopping}>
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main className="success-page">
      <div className="success-card">
        <div className="success-icon">
          <CheckCircle size={54} />
        </div>

        <p className="eyebrow">THANK YOU FOR SHOPPING WITH US</p>
        <h1>Order placed successfully!</h1>

        <p className="success-description">
          Your order has been received. We're getting your
          sneakers ready.
        </p>

        <div className="order-number">
          <Package size={20} />
          <span>Order ID: {order.orderId}</span>
        </div>

        <div className="success-details">
          <h2>Delivery details</h2>
          <p><strong>{order.customer.name}</strong></p>
          <p>{order.customer.address}</p>
          <p>
            {order.customer.city}, {order.customer.state} -{" "}
            {order.customer.pincode}
          </p>
          <p>{order.customer.phone}</p>
          <p>{order.customer.email}</p>
        </div>

        <div className="success-details">
          <h2>Order summary</h2>

          {order.items.map((item) => (
            <div
              className="success-order-item"
              key={`${item.id}-${item.size}`}
            >
              <span>
                {item.name} · UK {item.size} × {item.quantity}
              </span>
              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div className="success-total">
            <span>Total paid / payable</span>
            <strong>
              ₹{order.total.toLocaleString("en-IN")}
            </strong>
          </div>

          <p className="payment-note">
            Payment method:{" "}
            {order.paymentMethod === "cod"
              ? "Cash on Delivery"
              : "Demo Online Payment"}
          </p>
        </div>

        <button
          className="place-order-button"
          onClick={onContinueShopping}
        >
          Continue Shopping <ArrowRight size={17} />
        </button>
      </div>
    </main>
  );
}

export default Success;
