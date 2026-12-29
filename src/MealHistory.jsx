export default function MealHistory({ canUndo, canRedo, onUndo, onRedo }) {
  return (
    <div className="meal-history" role="group" aria-label="Meal history">
      <button type="button" onClick={onUndo} disabled={!canUndo}>
        Undo
      </button>
      <button type="button" onClick={onRedo} disabled={!canRedo}>
        Redo
      </button>
    </div>
  );
}
