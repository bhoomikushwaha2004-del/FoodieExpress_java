import React, { useState } from "react";

function PriceRange({ setMenu }) {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  function filterPrice() {
    fetch(`http://localhost:8080/api/menu/price?min=${min}&max=${max}`)
      .then(res => res.json())
      .then(data => setMenu(data));
  }

  return (
    <div className="input-group mb-4">
      <input
        type="number"
        className="form-control"
        placeholder="Min Price"
        value={min}
        onChange={(e) => setMin(e.target.value)}
      />

      <input
        type="number"
        className="form-control"
        placeholder="Max Price"
        value={max}
        onChange={(e) => setMax(e.target.value)}
      />

      <button className="btn btn-success" onClick={filterPrice}>
        Apply
      </button>
    </div>
  );
}

export default PriceRange;
