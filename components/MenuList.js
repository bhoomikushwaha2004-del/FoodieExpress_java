import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function MenuList({ menu }) {
  const { addToCart } = useContext(CartContext); // ✔ Correct function from context

  // Prevent crash if menu is undefined
  if (!Array.isArray(menu)) {
    return <p className="text-center">No items available.</p>;
  }

  return (
    <div className="row">
      {menu.map((item) => (
        <div className="col-md-4 mb-4" key={item.id}>
          <div className="card shadow-sm">

            <img
              src={item.imageUrl}
              className="card-img-top"
              style={{ height: "200px", objectFit: "cover" }}
              alt={item.name}
            />

            <div className="card-body">

              {/* CATEGORY BADGE */}
              <span className="badge bg-warning text-dark mb-2">
                {item.category}
              </span>

              <h5 className="card-title">{item.name}</h5>
              <p className="card-text">{item.description}</p>
              <h6 className="text-success fw-bold">₹{item.price}</h6>

              {/* ADD TO CART BUTTON */}
              <button
                className="btn btn-primary w-100"
                onClick={() => {
                  const user = JSON.parse(localStorage.getItem("user"));

                  if (!user) {
                    alert("Please login to add items to cart!");
                    window.location.href = "/login";
                    return;
                  }

                  addToCart(item); // ✔ Correct function call
                  alert(item.name + " added to cart!");
                }}
              >
                Add to Cart
              </button>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MenuList;
