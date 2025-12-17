import React, { useEffect, useState } from "react";
// import CarouselHome from "../components/CarouselHome";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import MenuList from "../components/MenuList";
import Carousel from "../components/Carousel";

function Home() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/menu/all")
      .then((res) => res.json())
      .then((data) => setMenu(data));
  }, []);

  return (
    <div>

      {/* 🔥 SAME CAROUSEL AS BEFORE */}
      <Carousel />

      {/* 🔥 SAME WELCOME SECTION */}
      <div className="text-center mt-4">
        <h2>
          🍽️ Welcome to <span className="text-primary">FoodieExpress</span>
        </h2>
        <p className="text-muted">
          Search, Filter, Sort & Order your favourite meals instantly 😊
        </p>
      </div>

      {/* 🔥 SAME SEARCH BAR */}
      <div className="mt-4 px-3">
        <SearchBar setMenu={setMenu} />
      </div>

      {/* 🔥 SAME FILTER SECTION (Category + Sorting) */}
      <div className="mt-3 px-3">
        <FilterBar setMenu={setMenu} />
      </div>

      {/* 🔥 FOOD ITEMS LIST (same look) */}
      <div className="container mt-4">
        <MenuList menu={menu} />
      </div>

    </div>
  );
}

export default Home;
