import { useEffect, useRef, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const starters = [
  "Why do plants need sunlight?",
  "Explain fractions with a real-life example.",
  "Why does a bicycle slow down when I stop pedalling?"
];

export default function App() {
  const [grade, setGrade] = useState("Class 8");
  const [subject, setSubject] = useState("Science");
  const [language, setLanguage] = useState("English");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, busy]);

  async function sendMessage(text = input) {
    const message = text.trim();
    if (!message || busy) return;

    setError("");
    setInput("");
    const previousHistory = history;
    setHistory((items) => [...items, { role: "user", text: message }]);
    setBusy(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: previousHistory.slice(-20),
          grade,
          subject,
          language
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong. Please try again.");
      }

      setHistory((items) => [...items, { role: "model", text: data.reply }]);
    } catch (err) {
      setError(err.message || "Could not connect to PUCHHO. Is the backend running?");
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function resetChat() {
    setHistory([]);
    setError("");
    setInput("");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={resetChat} aria-label="PUCHHO home">
          <span className="brand-mark">P</span>
          <span>PUCHHO</span>
        </a>
        <span className="top-tag">Your Socratic AI Study Buddy</span>
        <button className="new-chat" onClick={resetChat}>＋ New chat</button>
      </header>

      <main className="layout">
        <aside className="sidebar">
          <div>
            <p className="eyebrow">YOUR LEARNING SPACE</p>
            <h2>Let's learn<br />something new.</h2>
            <p className="muted">Small questions. Big understanding.</p>
          </div>

          <div className="settings-card">
            <label>
              Your class
              <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                {Array.from({ length: 5 }, (_, i) => `Class ${i + 6}`).map((v) =>
                  <option key={v}>{v}</option>
                )}
              </select>
            </label>
            <label>
              Subject
              <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option>Maths</option>
                <option>Science</option>
                <option>Social Science</option>
                <option>English</option>
              </select>
            </label>
            <label>
              Language
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option>English</option>
                <option>Hindi</option>
              </select>
            </label>
          </div>

          <div className="promise">
            <span className="promise-icon">✦</span>
            <div>
              <strong>We don't just give answers.</strong>
              <p>We help you discover them.</p>
            </div>
          </div>
          <p className="sidebar-foot">Made for curious minds in Bharat 🇮🇳</p>
        </aside>

        <section className="chat-panel">
          <div className="chat-heading">
            <div className="bot-avatar">P</div>
            <div>
              <h1>Learn with Puchho</h1>
              <p><span className="online-dot" /> AI study buddy · Ready to help</p>
            </div>
          </div>

          <div className="messages" aria-live="polite">
            {history.length === 0 ? (
              <div className="welcome">
                <div className="welcome-spark">✦</div>
                <p className="eyebrow">WELCOME, LEARNER!</p>
                <h2>What are you curious<br />about today?</h2>
                <p className="welcome-copy">
                  Ask me anything from your class. I'll guide you with questions,
                  hints and everyday examples.
                </p>
                <div className="starter-list">
                  {starters.map((starter) => (
                    <button key={starter} onClick={() => sendMessage(starter)}>
                      <span>↗</span>{starter}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              history.map((item, index) => (
                <div className={`message-row ${item.role === "user" ? "user-row" : ""}`} key={index}>
                  {item.role === "model" && <div className="mini-avatar">P</div>}
                  <div className={`message-bubble ${item.role === "user" ? "user-bubble" : "ai-bubble"}`}>
                    {item.text}
                  </div>
                </div>
              ))
            )}
            {busy && (
              <div className="message-row">
                <div className="mini-avatar">P</div>
                <div className="message-bubble ai-bubble typing">Puchho is thinking<span>...</span></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {error && <div className="error-message" role="alert">{error}</div>}

          <form className="composer" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your question here..."
              aria-label="Your question"
              maxLength={2000}
              disabled={busy}
            />
            <button type="submit" disabled={busy || !input.trim()}>
              {busy ? "..." : "Ask Puchho ↗"}
            </button>
          </form>
          <p className="disclaimer">PUCHHO can make mistakes. Use it as a learning helper, not a replacement for your teacher.</p>
        </section>
      </main>
    </div>
  );
}
