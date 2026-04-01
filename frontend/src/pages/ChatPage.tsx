import React, { useLayoutEffect, useRef, useState } from "react";
import AIResponseRenderer from "../components/AIResponseRenderer";
import { useChat } from "../hooks/useChat";
import { Message } from "../types";

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { send } = useChat();

  const sendChatMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await send(input);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        response: response,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAction = async (action: any) => {
    if (action.actionType === "FLOW_NEXT") {
      const response = await send({
        actionType: action.actionType,
        payload: action.payload,
      });
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        response: response,
      };
      setMessages((prev) => [...prev, aiMessage]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  useLayoutEffect(() => {
  if (
    containerRef.current &&
    messages.length > 0 &&
    messages[messages.length - 1].role === "ai"
  ) {
    setTimeout(() => {
      containerRef.current!.scrollTop =
        containerRef.current!.scrollHeight;
    }, 100);
  }
}, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>SISC Enterprise Assistant</h1>
        <p>Intelligent chatbot with structured UI responses</p>
      </div>

      <div className="message-history" ref={containerRef}>
        {messages.length === 0 && (
          <div className="welcome-message">
            <div className="ai-message">
              <div className="message-bubble">
                <p>
                  👋 Hello! I'm your A2-UI Enterprise Assistant. I can help you
                  with:
                </p>
                <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
                  <li>Creating support tickets</li>
                  <li>Applying for leave</li>
                  <li>Product comparisons</li>
                  <li>Documentation access</li>
                </ul>
                <p style={{ margin: "8px 0 0 0" }}>
                  Try saying "create ticket" or "apply leave" to see the
                  interactive forms!
                </p>
              </div>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.role}-message ${message.role === "user" ? "popin-right" : "popin-left"}`}
          >
            <div className="message-bubble">
              {message.role === "user" ? (
                <p>{message.content}</p>
              ) : message.response ? (
                <AIResponseRenderer
                  response={message.response}
                  onAction={handleAction}
                />
              ) : (
                <p>{message.content}</p>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message ai-message">
            <div className="message-bubble">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="input-area">
        <div className="message-input-container">
          <textarea
            className="message-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
            rows={1}
            style={{ minHeight: "48px", maxHeight: "120px" }}
          />
        </div>
        <button
          className="send-button"
          onClick={sendChatMessage}
          disabled={!input.trim() || isTyping}
        >
          {isTyping ? (
            <>
              <div className="loading-spinner"></div>
              Sending...
            </>
          ) : (
            <>
              Send
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
