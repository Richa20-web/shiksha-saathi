import React, { useState } from "react";

function ChatArea() {
  const [messages, setMessages] = useState([
    { sender: "AI", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { sender: "You", text: input },
      { sender: "AI", text: "Thanks! I’ll help you with that." },
    ]);

    setInput("");
  };

  return (
    <div className="chat-area">
      {messages.map((msg, index) => (
        <div className="chat-box" key={index}>
          <strong>{msg.sender}:</strong> {msg.text}
        </div>
      ))}

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatArea;
