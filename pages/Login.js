import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ⭐ Redirect object

  function handleLogin(e) {
  e.preventDefault();

  fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: {
  "Content-Type": "application/json",
  "Authorization": "Bearer " + localStorage.getItem("token")
}
  ,
    body: JSON.stringify({ email, password }),
  })
    .then(res => {
      if (!res.ok) throw new Error("Login failed");
      return res.json();
    })
    .then(data => {
      console.log(data.token);
      
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    })
    .catch(() => alert("Invalid email or password"));
}


  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <h3 className="text-center mb-4">Login</h3>

      <form className="card p-4 shadow" onSubmit={handleLogin}>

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

        <button className="btn btn-success w-100">Login</button>
      </form>

      <p className="text-center mt-3">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-primary fw-bold">
          Register here
        </Link>
      </p>
    </div>
  );
}

export default Login;
