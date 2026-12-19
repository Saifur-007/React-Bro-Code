export default function List(props) {
  const category = props.category;
  const itemsList = props.items;

  const listItems = itemsList.map((items) => (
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
