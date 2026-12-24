import { useState } from "react";
import FoodCategoryFilter from "./FoodCategoryFilter";
import FoodSort from "./FoodSort";
import FoodSummary from "./FoodSummary";
import List from "./List";

export default function FoodSearch({ fruits, vegetables }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const searchText = query.trim().toLowerCase();

  function getResults(foods, foodCategory) {
    if (category !== "All" && category !== foodCategory) {
      return [];
    }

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

  const matchingFruits = getResults(fruits, "Fruits");
  const matchingVegetables = getResults(vegetables, "Vegetables");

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
      <FoodCategoryFilter category={category} onCategoryChange={setCategory} />
      <FoodSort sortBy={sortBy} onSortChange={setSortBy} />
      <FoodSummary foods={[...matchingFruits, ...matchingVegetables]} />
      {matchingFruits.length > 0 && (
        <List items={matchingFruits} category="Fruits" />
      )}
      {matchingVegetables.length > 0 && (
        <List items={matchingVegetables} category="Vegetables" />
      )}
    </>
  );
}
