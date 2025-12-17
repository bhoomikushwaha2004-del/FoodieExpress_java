import React from "react";

function SortBar({ setMenu }) {
  function sortLowHigh() {
    setMenu(prev => [...prev].sort((a, b) => a.price - b.price));
  }
  function sortHighLow() {
    setMenu(prev => [...prev].sort((a, b) => b.price - a.price));
  }

  return (
    <div className="d-flex gap-2 my-2">
      <button className="btn btn-outline-primary btn-sm" onClick={sortLowHigh}>
        ₹ Low → High
      </button>

      <button className="btn btn-outline-danger btn-sm" onClick={sortHighLow}>
        ₹ High → Low
      </button>
    </div>
  );
}

export default SortBar;
