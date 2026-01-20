import React from "react";

function Sidebar() {
  return (
    <div className="sidebar">
      <button className="new-chat">+ New Chat</button>
      <ul>
        <li>Classroom Issue</li>
        <li>Student Behavior</li>
        <li>Engagement Tips</li>
      </ul>
    </div>
  );
}

export default Sidebar;
