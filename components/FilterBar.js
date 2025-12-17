import React, { useState } from "react";

function FilterBar({ setMenu }) {
  const [category, setCategory] = useState("");

  // CATEGORY FILTER
  function onCategoryChange(value) {
    setCategory(value);

    if (value === "" || value === "All") {
      fetch("http://localhost:8080/api/menu/all")
        .then((res) => res.json())
        .then((data) => setMenu(data));
      return;
    }

    fetch(`http://localhost:8080/api/menu/category?category=${value}`)
      .then((res) => res.json())
      .then((data) => setMenu(data));
  }

  // SORTING
  function onSort(type) {
    fetch("http://localhost:8080/api/menu/all")
      .then((res) => res.json())
      .then((data) => {
        if (type === "low") data.sort((a, b) => a.price - b.price);
        else data.sort((a, b) => b.price - a.price);

        setMenu(data);
      });
  }

  return (
    <div
      className="d-flex gap-3 flex-wrap align-items-center mt-3"
      style={{ width: "100%" }}
    >
      {/* CATEGORY */}
      <select
        className="form-select"
        style={{ maxWidth: "200px" }}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All</option>
        <option value="Pizza">Pizza</option>
        <option value="Burger">Burger</option>
        <option value="Indian">Indian</option>
        <option value="Drinks">Drinks</option>
        <option value="Snacks">Snacks</option>
        <option value="Dessert">Dessert</option>
      </select>

      {/* SORT */}
      <button
        className="btn btn-outline-primary"
        onClick={() => onSort("low")}
      >
        ₹ Low → High
      </button>

      <button
        className="btn btn-outline-danger"
        onClick={() => onSort("high")}
      >
        ₹ High → Low
      </button>
    </div>
  );
}

export default FilterBar;
