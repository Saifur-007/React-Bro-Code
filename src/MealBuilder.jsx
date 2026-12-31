import { useReducer } from "react";
import FoodSearch from "./FoodSearch";
import MealBreakdown from "./MealBreakdown";
import MealHistory from "./MealHistory";
import SavedMeals from "./SavedMeals";
import ShoppingList from "./ShoppingList";

const initialHistory = { past: [], servings: {}, future: [] };

function mealReducer(history, action) {
  const { past, servings, future } = history;

  switch (action.type) {
    case "undo":
      if (!past.length) return history;
      return {
        past: past.slice(0, -1),
        servings: past.at(-1),
        future: [...future, servings],
      };
    case "redo":
      if (!future.length) return history;
      return {
        past: [...past, servings],
        servings: future.at(-1),
        future: future.slice(0, -1),
      };
    case "change": {
      const { id, amount } = action;
      const count = Math.max(0, (servings[id] ?? 0) + amount);
      return {
        past: [...past, servings],
        servings: { ...servings, [id]: count },
        future: [],
      };
    }
    case "load": {
      const ids = Object.keys({ ...servings, ...action.servings });
      const unchanged = ids.every(
        (id) => (servings[id] ?? 0) === (action.servings[id] ?? 0)
      );
      if (unchanged) return history;
      return { past: [...past, servings], servings: action.servings, future: [] };
    }
    default:
      return history;
  }
}

export default function MealBuilder({ fruits, vegetables }) {
  const [{ past, servings, future }, dispatch] = useReducer(mealReducer, initialHistory);

  function changeServings(id, amount) {
    dispatch({ type: "change", id, amount });
  }

  function loadMeal(nextServings) {
    dispatch({ type: "load", servings: nextServings });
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
        <div className="meal-heading">
          <h2>Your meal</h2>
          <MealHistory
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            onUndo={() => dispatch({ type: "undo" })}
            onRedo={() => dispatch({ type: "redo" })}
          />
        </div>
        <p className="meal-total" role="status">
          <strong>{totalCalories}</strong> calories
        </p>
        <MealBreakdown
          fruits={fruits}
          vegetables={vegetables}
          servings={servings}
        />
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
            <div className="meal-actions">
              <ShoppingList meal={meal} servings={servings} />
              <button type="button" onClick={() => loadMeal({})}>
                Clear meal
              </button>
            </div>
          </>
        )}
        <SavedMeals servings={servings} onLoad={loadMeal} />
      </section>
    </div>
  );
}
