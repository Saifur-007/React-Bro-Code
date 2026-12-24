const categories = ["All", "Fruits", "Vegetables"];

export default function FoodCategoryFilter({ category, onCategoryChange }) {
  return (
    <div className="food-categories" role="group" aria-label="Food category">
      {categories.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={category === option}
          onClick={() => onCategoryChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
