import React from "react";
import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container text-center mt-5">
      <div className="card shadow p-5" style={{ maxWidth: "500px", margin: "auto" }}>
        
        {/* Animated Green Check */}
        <div className="mb-4">
          <svg
            width="90"
            height="90"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              stroke: "green",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              animation: "tick 0.6s ease-in-out",
            }}
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <h2 className="text-success fw-bold">Order Placed Successfully!</h2>
        <p className="mt-2">
          Thank you for ordering with <strong>FoodieExpress</strong> 😋  
        </p>

        <Link to="/" className="btn btn-primary mt-4">
          Go to Home →
        </Link>
      </div>

      {/* Simple animation */}
      <style>
        {`
          @keyframes tick {
            0% { stroke-dasharray: 0 50; }
            100% { stroke-dasharray: 50 0; }
          }
        `}
      </style>
    </div>
  );
}

export default Success;
