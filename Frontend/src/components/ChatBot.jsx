
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 👋 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { from: "user", text: userText }]);
    setInput("");

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: userText,
      });

      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: res.data.reply,
          productLink: res.data.productLink || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Sorry, something went wrong 😕" },
      ]);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#000",
          color: "#fff",
          border: "none",
          fontSize: "22px",
        }}
      >
        💬
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "300px",
            height: "400px",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div className="p-2 bg-dark text-white text-center">
            Zivra Assistant 🤖
          </div>

          <div style={{ flex: 1, padding: "10px", overflowY: "auto" }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  textAlign: msg.from === "user" ? "right" : "left",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 10px",
                    borderRadius: "10px",
                    background: msg.from === "user" ? "#000" : "#f1f1f1",
                    color: msg.from === "user" ? "#fff" : "#000",
                    maxWidth: "90%",
                  }}
                >
                  {msg.text.split("\n").map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}

                  {msg.productLink && (
                    <div style={{ marginTop: "6px" }}>
                      <button
                        className="btn btn-link p-0"
                        onClick={() => navigate(msg.productLink)}
                      >
                        🔗 View Product
                      </button>
                    </div>
                  )}
                </span>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="p-2 d-flex">
            <input
              className="form-control me-2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type here..."
            />
            <button className="btn btn-dark" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
