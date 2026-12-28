import { useState } from "react";

const storageKey = "mealBuilder.savedMeals";

function readSavedMeals() {
  try {
    const meals = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return meals.filter((meal) =>
      typeof meal?.name === "string" &&
      meal.servings &&
      Object.values(meal.servings).every(Number.isSafeInteger)
    );
  } catch {
    return [];
  }
}

export default function SavedMeals({ servings, onLoad }) {
  const [meals, setMeals] = useState(readSavedMeals);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const hasFood = Object.values(servings).some((count) => count > 0);
  const trimmedName = name.trim();
  const nameTaken = meals.some(
    (meal) => meal.name.toLowerCase() === trimmedName.toLowerCase()
  );

  function updateMeals(nextMeals) {
    setMeals(nextMeals);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextMeals));
      setMessage("");
    } catch {
      setMessage("Browser storage is unavailable. Changes last until you refresh.");
    }
  }

  function saveMeal(event) {
    event.preventDefault();
    if (!hasFood || !trimmedName || nameTaken) return;

    updateMeals([...meals, { name: trimmedName, servings }]);
    setName("");
  }

  return (
    <section className="saved-meals">
      {hasFood && (
        <form onSubmit={saveMeal}>
          <input
            aria-label="Meal name"
            placeholder="Meal name"
            maxLength={40}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <button type="submit" disabled={!trimmedName || nameTaken}>
            Save meal
          </button>
        </form>
      )}
      {hasFood && nameTaken && <p role="status">Choose a different meal name.</p>}
      {message && <p role="status">{message}</p>}
      {meals.length > 0 && (
        <>
          <h3>Saved meals</h3>
          <ul>
            {meals.map((meal) => (
              <li key={meal.name}>
                <span>{meal.name}</span>
                <button
                  type="button"
                  aria-label={`Load ${meal.name}`}
                  onClick={() => {
                    onLoad(meal.servings);
                    setName("");
                  }}
                >
                  Load
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${meal.name} from saved meals`}
                  onClick={() => updateMeals(meals.filter((item) => item !== meal))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
