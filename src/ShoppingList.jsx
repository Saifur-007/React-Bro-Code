import { useRef, useState } from "react";

export default function ShoppingList({ meal, servings }) {
  const dialog = useRef(null);
  const [checked, setChecked] = useState({});

  // A changed quantity needs checking again.
  function isChecked(id) {
    return checked[id] === servings[id];
  }

  function toggleItem(id, selected) {
    setChecked((current) => ({
      ...current,
      [id]: selected ? servings[id] : 0,
    }));
  }

  const completed = meal.filter((food) => isChecked(food.id)).length;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        Shopping list
      </button>
      <dialog ref={dialog} className="shopping-list" aria-labelledby="shopping-title">
        <div className="meal-heading">
          <h2 id="shopping-title">Shopping list</h2>
          <button type="button" onClick={() => dialog.current.close()}>
            Close
          </button>
        </div>
        <p role="status">
          {completed === meal.length
            ? "All items collected!"
            : `${completed} of ${meal.length} collected`}
        </p>
        <progress aria-label="Items collected" value={completed} max={meal.length} />
        <ul>
          {meal.map(({ id, name }) => (
            <li key={id}>
              <label>
                <input
                  type="checkbox"
                  checked={isChecked(id)}
                  onChange={(event) => toggleItem(id, event.target.checked)}
                />
                <span>{name}</span>
                <small>
                  {servings[id]} {servings[id] === 1 ? "serving" : "servings"}
                </small>
              </label>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={completed === 0}
          onClick={() => setChecked({})}
        >
          Uncheck all
        </button>
      </dialog>
    </>
  );
}
