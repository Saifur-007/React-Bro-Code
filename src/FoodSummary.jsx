export default function FoodSummary({ foods }) {
  const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0);

  return (
    <p className="food-summary" role="status">
      {foods.length === 0 ? (
        "No matching foods found."
      ) : (
        <>
          {foods.length} {foods.length === 1 ? "food" : "foods"} ·{" "}
          <strong>{totalCalories} calories</strong> total
        </>
      )}
    </p>
  );
}
