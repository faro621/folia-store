import CategoryCard from "./CategoryCard";
import "./ShopByCategory.css";

const categories = [
  {
    id: 1,
    title: "Indoor Plants",
    description: "Bring life into your space",
    image: "/images/categories/indoor-plants.jpg",
    link: "/shop/indoor-plants"
  },
  {
    id: 2,
    title: "Pots & Planters",
    description: "Beautiful homes for your plants",
    image: "/images/categories/planters.jpg",
    link: "/shop/planters"
  },
  {
    id: 3,
    title: "Plant Care",
    description: "Everything your plants need",
    image: "/images/categories/plant-care.jpg",
    link: "/shop/plant-care"
  },
  {
    id: 4,
    title: "Gifts",
    description: "Thoughtful botanical gifts",
    image: "/images/categories/gifts.jpg",
    link: "/shop/gifts"
  }
];

function ShopByCategory() {
  return (
    <section className="categories-section">

      <div className="categories-heading">
        <h2>Explore Our Collection</h2>
        <p>Find something beautiful for every corner.</p>
      </div>

      <div className="categories-grid">
        {categories.map(category => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}
      </div>

    </section>
  );
}

export default ShopByCategory;