import { useState } from "react";
import FoodSort from "./FoodSort";
import List from "./List";

export default function FoodSearch({ fruits, vegetables }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const searchText = query.trim().toLowerCase();

  function getResults(foods) {
    const matches = foods.filter((food) =>
      food.name.toLowerCase().includes(searchText)
    );

    switch (sortBy) {
      case "name":
        return matches.sort((a, b) => a.name.localeCompare(b.name));
      case "lowest":
        return matches.sort((a, b) => a.calories - b.calories);
      case "highest":
        return matches.sort((a, b) => b.calories - a.calories);
      default:
        return matches;
    }
  }

  const matchingFruits = getResults(fruits);
  const matchingVegetables = getResults(vegetables);

  return (
    <>
      <label className="food-search">
        Search fruits and vegetables
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try apple or corn"
        />
      </label>
      <FoodSort sortBy={sortBy} onSortChange={setSortBy} />
      {matchingFruits.length > 0 && (
        <List items={matchingFruits} category="Fruits" />
      )}
      {matchingVegetables.length > 0 && (
        <List items={matchingVegetables} category="Vegetables" />
      )}
      {matchingFruits.length === 0 && matchingVegetables.length === 0 && (
        <p role="status">No matching foods found.</p>
      )}
    </>
  );
}
