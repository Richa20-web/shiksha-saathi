import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>AI-Based Classroom Assistant</h1>

      <p className="home-subtitle">
        Instant classroom management suggestions powered by AI
      </p>

      <button className="btn" onClick={() => navigate("/assistant")}>
        Start Assistant
      </button>
    </div>
  );
}

export default Home;
