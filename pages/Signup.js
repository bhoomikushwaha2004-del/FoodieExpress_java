import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ⭐ Redirect object

  function handleSignup(e) {
    e.preventDefault();

    const body = { name, email, password };

    fetch("http://localhost:8080/api/user/signup", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(body),
})
.then(res => {
  if (!res.ok) {
    throw new Error("Signup failed");
  }
  return res.json();
})
.then(() => {
  alert("Signup successful!");
  navigate("/login");
})
.catch(err => {
  alert("Signup failed (check backend)");
});

  }

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <h3 className="text-center mb-4">Create Account</h3>

      <form className="card p-4 shadow" onSubmit={handleSignup}>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input 
            type="text"
            className="form-control"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input 
            type="email"
            className="form-control"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input 
            type="password"
            className="form-control"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary w-100">Signup</button>
      </form>

      {/* ⭐ LINK → Go to Login */}
      <p className="text-center mt-3">
        Already have an account?{" "}
        <Link to="/login" className="text-primary fw-bold">
          Login here
        </Link>
      </p>
    </div>
  );
}

export default Signup;
