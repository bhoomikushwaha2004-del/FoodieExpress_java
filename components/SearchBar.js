import React, { useState } from "react";

function SearchBar({ setMenu }) {
  const [text, setText] = useState("");

  function handleSearch() {
    fetch(`http://localhost:8080/api/menu/search?name=${text}`)
      .then((res) => res.json())
      .then((data) => setMenu(data));
  }

  return (
    <div className="input-group mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Search food by name..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn btn-primary" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
