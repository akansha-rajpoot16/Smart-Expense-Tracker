import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password
      });

      // 🔐 Store Token
      localStorage.setItem("token", res.data.token);

      // Decode userId from token
      const decoded = JSON.parse(atob(res.data.token.split(".")[1]));
      localStorage.setItem("userId", decoded.id);

      // 🎉 Success Popup + Redirect
      Swal.fire({
        title: "Login Successful 🎉",
        text: "Welcome back to Smart Expense Tracker!",
        icon: "success",
        confirmButtonText: "Continue",
        confirmButtonColor: "#4facfe"
      }).then(() => {
        // 🔥 Reload app so Dashboard shows
        window.location.reload();
      });

    } catch (error) {

      // ❌ Error Popup
      Swal.fire({
        title: "Login Failed",
        text: error.response?.data?.message || "Invalid Email or Password",
        icon: "error",
        confirmButtonColor: "#ff4d4d"
      });

    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>Smart Expense Tracker 💰</h2>
        <p>Login to manage your finances</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

      </div>

    </div>
  );
}

export default Login;