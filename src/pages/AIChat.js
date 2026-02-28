import React, { useState } from "react";
import axios from "axios";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const userMsg = { sender: "user", text: message };
    setChat([...chat, userMsg]);

    const res = await axios.post("https://your-backend.onrender.com/api/chat", {
      message,
    });

    const botMsg = { sender: "bot", text: res.data.reply };
    setChat((prev) => [...prev, botMsg]);

    setMessage("");
  };

  return (
    <div style={{ padding: "30px", marginLeft: "220px" }}>
      <h2>AI Pandemic Assistant</h2>

      <div style={{ height: "400px", overflowY: "auto", marginBottom: "20px" }}>
        {chat.map((msg, index) => (
          <div key={index} style={{
            textAlign: msg.sender === "user" ? "right" : "left",
            margin: "10px"
          }}>
            <span style={{
              padding: "10px",
              borderRadius: "10px",
              background: msg.sender === "user" ? "#355872" : "#ECECEC",
              color: msg.sender === "user" ? "#fff" : "#000"
            }}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask about symptoms, safety..."
        style={{ padding: "10px", width: "70%" }}
      />
      <button onClick={sendMessage} style={{ padding: "10px" }}>
        Send
      </button>
    </div>
  );
};

export default AIChat;