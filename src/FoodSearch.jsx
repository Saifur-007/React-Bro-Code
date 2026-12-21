import { useState } from "react";
import List from "./List";

export default function FoodSearch({ fruits, vegetables }) {
  const [query, setQuery] = useState("");
  const searchText = query.trim().toLowerCase();

  function matchesSearch(food) {
    return food.name.toLowerCase().includes(searchText);
  }

  const matchingFruits = fruits.filter(matchesSearch);
  const matchingVegetables = vegetables.filter(matchesSearch);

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
