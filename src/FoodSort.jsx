export default function FoodSort({ sortBy, onSortChange }) {
  return (
    <label className="food-sort">
      Sort by
      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="default">Original order</option>
        <option value="name">Name (A–Z)</option>
        <option value="lowest">Calories (low to high)</option>
        <option value="highest">Calories (high to low)</option>
      </select>
    </label>
  );
}
