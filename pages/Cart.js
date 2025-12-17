import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeItem,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-4">🛒 Your Cart</h3>

      {cart.length === 0 ? (
        <h5>Your cart is empty 😢</h5>
      ) : (
        <>
          <div className="list-group">
            {cart.map((item) => (
              <div
                className="list-group-item d-flex justify-content-between align-items-center"
                key={item.id}
              >
                <div>
                  <h5>{item.name}</h5>
                  <p className="mb-1">₹{item.price}</p>

                  <div className="btn-group">
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => decreaseQty(item.id)}
                    >
                      -
                    </button>
                    <button className="btn btn-light" disabled>
                      {item.qty}
                    </button>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => increaseQty(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h4 className="mt-4">
            Total: <span className="text-success">₹{totalPrice}</span>
          </h4>

          <Link to="/checkout" className="btn btn-primary mt-3">
            Proceed to Checkout →
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
