import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [showSignup, setShowSignup] = useState(false);

  // Check token
  const token = localStorage.getItem("token");

  // If logged in → show dashboard
  if (token) {
    return <Dashboard />;
  }

  // If not logged in → show auth pages
  return (
    <div>

      {showSignup ? <Signup /> : <Login />}

      <div style={{ textAlign: "center", marginTop: "10px" }}>
        {showSignup ? (
          <p
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => setShowSignup(false)}
          >
            Already have an account? Login
          </p>
        ) : (
          <p
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => setShowSignup(true)}
          >
            Don’t have an account? Signup
          </p>
        )}
      </div>

    </div>
  );
}

export default App;