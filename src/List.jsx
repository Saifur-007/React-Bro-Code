import PropTypes from "prop-types";

export default function List({ category = "Category", items = [], onAdd }) {
  const listItems = items.map(({ id, name, calories }) => (
    <li key={id}>
      <strong>{name}</strong>
      <span>{calories} cal</span>
      {onAdd && (
        <button
          type="button"
          aria-label={`Add ${name} to meal`}
          onClick={() => onAdd(id)}
        >
          + Add
        </button>
      )}
    </li>
  ));

  return (
    <>
      <h3 className="list-category">{category}</h3>
      <ul className="list-items">{listItems}</ul>
    </>
  );
}

List.propTypes = {
  category: PropTypes.string,
  onAdd: PropTypes.func,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      calories: PropTypes.number,
    }),
  ),
};
