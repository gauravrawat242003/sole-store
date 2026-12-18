
import { useState } from "react";
import { ShoppingBag } from "lucide-react";

function ProductCard({ product, onAddToBag }) {
  const [selectedSize, setSelectedSize] = useState("UK 8");

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <span className="discount-badge">
          {discount}% OFF
        </span>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-color">
          {product.color}
        </p>

        <div className="price-row">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.mrp.toLocaleString("en-IN")}</del>
        </div>

        <div className="size-options">
          {sizes.map((size) => (
            <button
              key={size}
              className={selectedSize === size ? "size active" : "size"}
              onClick={() => setSelectedSize(size)}
            >
              {size.replace("UK ", "")}
            </button>
          ))}
        </div>

        <button
          className="add-button"
          onClick={() => onAddToBag(product, selectedSize)}
        >
          <ShoppingBag size={16} />
          Add to Bag
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
