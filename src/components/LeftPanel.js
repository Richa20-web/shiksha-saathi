import React from "react";

function LeftPanel() {
  return (
    <div className="left-panel">
      <span className="badge">Freebie 🔥</span>

      <h1>
        Shiksha
        <br />
        Saathi
      </h1>

      <ul className="features">
        <li>✔ Works in Low Internet Areas</li>
        <li>✔ Local Language Friendly</li>
        <li>✔ Teacher-Centric Design</li>
      </ul>

      <div className="contact">
        <h3>Connect with me!</h3>
        <p>for any UI/UX design projects</p>
        <a href="#">email@example.com</a>
      </div>
    </div>
  );
}

export default LeftPanel;
