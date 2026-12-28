import { useState } from "react";
import FoodSearch from "./FoodSearch";
import SavedMeals from "./SavedMeals";

export default function MealBuilder({ fruits, vegetables }) {
  const [servings, setServings] = useState({});

  function changeServings(id, amount) {
    setServings((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + amount),
    }));
  }

  const meal = [...fruits, ...vegetables].filter((food) => servings[food.id] > 0);
  const totalCalories = meal.reduce(
    (total, food) => total + food.calories * servings[food.id],
    0
  );

  return (
    <div className="meal-builder">
      <section className="food-browser">
        <h2>Build a meal</h2>
        <FoodSearch
          fruits={fruits}
          vegetables={vegetables}
          onAdd={(id) => changeServings(id, 1)}
        />
      </section>

      <section className="meal-panel">
        <h2>Your meal</h2>
        <p className="meal-total" role="status">
          <strong>{totalCalories}</strong> calories
        </p>
        {meal.length === 0 ? (
          <p>Add a food to start your meal.</p>
        ) : (
          <>
            <ul className="meal-items">
              {meal.map(({ id, name, calories }) => (
                <li key={id}>
                  <div>
                    <strong>{name}</strong>
                    <small>{calories * servings[id]} cal</small>
                  </div>
                  <div className="serving-controls">
                    <button
                      type="button"
                      aria-label={`Remove one serving of ${name}`}
                      onClick={() => changeServings(id, -1)}
                    >
                      −
                    </button>
                    <span>{servings[id]}</span>
                    <button
                      type="button"
                      aria-label={`Add one serving of ${name}`}
                      onClick={() => changeServings(id, 1)}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => setServings({})}>
              Clear meal
            </button>
          </>
        )}
        <SavedMeals servings={servings} onLoad={setServings} />
      </section>
    </div>
  );
}
