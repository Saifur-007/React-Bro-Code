import PropTypes from "prop-types";

export default function List({ category = "Category", items = [] }) {
  const listItems = items.map((items) => (
    <li key={items.id}>
      {items.name}: &nbsp;{" "}
      <b>
        {items.calories}
        <b></b>
      </b>
    </li>
  ));

  return (
    <>
      <h3 className="list-category">{category}</h3>
      <h3 className="list-items">{listItems}</h3>
    </>
  );
}

List.propTypes = {
  category: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      calories: PropTypes.number,
    }),
  ),
};
