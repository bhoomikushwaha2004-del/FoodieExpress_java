import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  // ✅ ULTRA SAFE USER PARSE
  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }


  // ✅ Logout
  function handleLogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold text-white" to="/">
        🍔FoodieExpress
      </Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto align-items-center">

          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          {!user ? (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/signup">Signup</Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <span className="nav-link text-warning fw-bold">
                  Hi, {user.name}
                </span>
              </li>

              <li className="nav-item">
                <button
                  className="btn btn-danger btn-sm ms-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </>
          )}

          <li className="nav-item">
            <Link className="nav-link" to="/cart">
              Cart 🛒 <span className="badge bg-success">{cart.length}</span>
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
