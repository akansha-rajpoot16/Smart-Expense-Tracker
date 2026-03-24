import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/register", {
        name,
        email,
        password
      });

      Swal.fire({
        title: "Signup Successful 🎉",
        text: "You can login now",
        icon: "success",
        confirmButtonColor: "#4facfe"
      });

    } catch (error) {
      Swal.fire({
        title: "Signup Failed",
        text: error.response?.data?.message || "Try again",
        icon: "error"
      });
    }
  };

  return (
    <div className="signup-bg">

      <div className="signup-glass">

        <h2>Create Account 📝</h2>
        <p>Join Smart Expense Tracker</p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Signup</button>

        </form>

      </div>

    </div>
  );
}

export default Signup;