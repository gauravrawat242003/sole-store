
import { Minus, Plus, Trash2 } from "lucide-react";

function BagItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="bag-item">
      <div className="bag-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="bag-item-details">
        <p className="bag-item-category">{item.category}</p>

        <h3>{item.name}</h3>

        <p className="bag-item-color">{item.color}</p>

        <p className="bag-item-size">Size: {item.size}</p>

        <div className="bag-item-prices">
          <strong>
            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
          </strong>

          <del>
            ₹{(item.mrp * item.quantity).toLocaleString("en-IN")}
          </del>
        </div>

        <div className="bag-item-actions">
          <div className="quantity-control">
            <button
              onClick={() =>
                onUpdateQuantity(item.id, item.size, -1)
              }
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() =>
                onUpdateQuantity(item.id, item.size, 1)
              }
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            className="remove-button"
            onClick={() => onRemove(item.id, item.size)}
          >
            <Trash2 size={14} />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default BagItem;
