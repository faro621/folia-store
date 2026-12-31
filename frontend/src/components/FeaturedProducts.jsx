import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

const products = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor Plants",
    price: 45,
    image: "/images/products/monstera.jpg"
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    category: "Indoor Plants",
    price: 65,
    image: "/images/products/fiddle-leaf.jpg"
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 35,
    image: "/images/products/snake-plant.jpg"
  },
  {
    id: 4,
    name: "Olive Tree",
    category: "Indoor Plants",
    price: 80,
    image: "/images/products/olive-tree.jpg"
  }
];

function FeaturedProducts({ onAddToCart }) {
  return (
    <section className="featured-section">

      <div className="featured-heading">
        <h2>Our Bestsellers</h2>
        <p>A selection of our most loved plants and essentials.</p>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

    </section>
  );
}

export default FeaturedProducts;