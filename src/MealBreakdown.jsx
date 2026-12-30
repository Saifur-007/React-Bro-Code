import { useState } from "react";

export default function MealBreakdown({ fruits, vegetables, servings }) {
  const [metric, setMetric] = useState("Calories");

  function categoryTotal(foods) {
    return foods.reduce((total, food) => {
      const count = servings[food.id] ?? 0;
      return total + (metric === "Calories" ? count * food.calories : count);
    }, 0);
  }

  const fruitTotal = categoryTotal(fruits);
  const vegetableTotal = categoryTotal(vegetables);
  const total = fruitTotal + vegetableTotal;
  if (total === 0) return null;

  const fruitShare = (fruitTotal / total) * 100;
  const fruitPercent = Math.round(fruitShare);

  return (
    <section className="meal-breakdown" aria-label="Meal breakdown">
      <div className="breakdown-options" role="group" aria-label="Show breakdown by">
        {["Calories", "Servings"].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={metric === option}
            onClick={() => setMetric(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="breakdown-bar" aria-hidden="true">
        <div style={{ width: `${fruitShare}%` }} />
      </div>
      <dl>
        <div>
          <dt>Fruits</dt>
          <dd>{fruitTotal} ({fruitPercent}%)</dd>
        </div>
        <div>
          <dt>Vegetables</dt>
          <dd>{vegetableTotal} ({100 - fruitPercent}%)</dd>
        </div>
      </dl>
    </section>
  );
}
