import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftPanel from "../components/LeftPanel";

function Assistant() {
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [issue, setIssue] = useState("");
  const [response, setResponse] = useState(null);

  const aiResponses = {
    "Attendance Issues": {
      rootCause: "Students skipping classes or arriving late",
      suggestions: [
        "Take attendance regularly and mark late entries",
        "Engage students with short, interesting openings",
        "Reward punctual students to encourage attendance",
      ],
    },
    "Academic Difficulties": {
      rootCause: "Students not understanding the material",
      suggestions: [
        "Use simpler examples and step-by-step explanations",
        "Offer peer mentoring or study groups",
        "Conduct quick quizzes to assess understanding",
      ],
    },
    "Student Misbehavior": {
      rootCause: "Lack of discipline or attention",
      suggestions: [
        "Set clear classroom rules",
        "Use positive reinforcement for good behavior",
        "Address issues privately to avoid public embarrassment",
      ],
    },
    "Malpractice / Cheating": {
      rootCause: "Students attempting shortcuts during exams",
      suggestions: [
        "Supervise exams carefully",
        "Explain consequences of cheating",
        "Use varied question formats to prevent copying",
      ],
    },
    "Low Classroom Engagement": {
      rootCause: "Students not participating actively",
      suggestions: [
        "Involve students in discussions",
        "Use interactive activities or games",
        "Relate lessons to real-life situations",
      ],
    },
  };

  const handleSubmit = () => {
    if (!issue.trim()) return;

    const categoryResponse = aiResponses[category];
    setResponse(categoryResponse);
  };

  return (
    <div className="app">
      <LeftPanel />

      <div className="right-panel">
        <div className="assistant-container">
          {/* Header */}
          <div className="top-bar">
            <div className="logo">ShikshaSaathi</div>

            {/* ✅ Teacher Login now uses navigate */}
            <button className="btn-outline" onClick={() => navigate("/login")}>
              Teacher Login
            </button>
          </div>

          <div className="hero">
            <h2>AI Classroom Assistant</h2>
            <p>Select a problem category to get focused guidance</p>
          </div>

          <div className="category-section">
            <h3>Problem Categories</h3>
            <div className="categories">
              {Object.keys(aiResponses).map((item) => (
                <button
                  key={item}
                  className={`category-btn ${
                    category === item ? "active" : ""
                  }`}
                  onClick={() => {
                    setCategory(item);
                    setIssue("");
                    setResponse(null);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {category && (
            <div className="issue-section">
              <h3>Report Issue: {category}</h3>
              <textarea
                placeholder="Describe the classroom issue in detail..."
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
              />
              <button className="btn" onClick={handleSubmit}>
                Get AI Suggestions
              </button>
            </div>
          )}

          {/* AI Response */}
          {response && (
            <div className="response-section">
              <h3>AI Recommendations</h3>
              <p>
                <strong>Identified Cause:</strong> {response.rootCause}
              </p>
              <ul>
                {response.suggestions.map((s, index) => (
                  <li key={index}>✔ {s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Assistant;
