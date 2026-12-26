export default function ResetFiltersButton({ onReset, disabled }) {
  return (
    <button
      type="button"
      className="reset-filters"
      onClick={onReset}
      disabled={disabled}
    >
      Reset filters
    </button>
  );
}
