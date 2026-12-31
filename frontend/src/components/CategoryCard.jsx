function CategoryCard({ category }) {
  return (
    <a href={category.link} className="category-card">
      <img
        src={category.image}
        alt={category.title}
        className="category-image"
      />

      <div className="category-info">
        <h3>{category.title}</h3>
        <p>{category.description}</p>
      </div>
    </a>
  );
}

export default CategoryCard;