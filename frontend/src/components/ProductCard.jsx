import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  function increaseQuantity() {
    setQuantity(prev => prev + 1);
  }

  function decreaseQuantity() {
    setQuantity(prev => Math.max(1, prev - 1));
  }

  return (
    <div className="product-card">

      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.name}</h3>

        <p className="product-price">${product.price}</p>

        <div className="product-actions">
          <div className="quantity-control">
            <button onClick={decreaseQuantity}>-</button>
            <span>{quantity}</span>
            <button onClick={increaseQuantity}>+</button>
          </div>

          <button
            className="add-to-cart"
            onClick={() => onAddToCart(quantity)}
          >
            Add to Cart
          </button>
        </div>
      </div>

    </div>
  );
}

export default ProductCard;