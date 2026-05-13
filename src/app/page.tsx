"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Track loading state

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input };
    
    // Add user message to history immediately
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();

      if (data.content) {
        const aiResponse = { role: "ai" as const, content: data.content };
        setMessages((prev) => [...prev, aiResponse]);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="main">
      <div className="topBar">
        <h1 className="logo">ASK-AI</h1>
      </div>

      <section className="chatSection">
        <div className="aiCard">
          <div className="chatHeader">
            <div className="aiInfo">
              <div className="circle"></div>
              <div>
                <h2>ASK-AI</h2>
                <p>{isLoading ? "Thinking..." : "Smart conversations powered by AI"}</p>
              </div>
            </div>
            <div className="onlineStatus">
              {isLoading ? "Processing" : "Online"}
            </div>
          </div>

          <div className="chatHistory">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`message ${msg.role === "user" ? "userMessage" : "aiMessage"}`}
              >
                <p>{msg.content}</p>
              </div>
            ))}
          </div>

          <div className="chatInputArea">
            <input
              type="text"
              placeholder={isLoading ? "Waiting for response..." : "Ask anything..."}
              className="chatInput"
              value={input}
              disabled={isLoading}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage();
              }}
            />
            <button 
              className="sendBtn" 
              onClick={handleSendMessage}
              disabled={isLoading}
              style={{ opacity: isLoading ? 0.6 : 1 }}
            >
              {isLoading ? "..." : "Send"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}