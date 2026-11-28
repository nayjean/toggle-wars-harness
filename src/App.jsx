import { useEffect, useState } from "react";
import { script } from "./script.js";
import * as ev from "./events.js";


function Chat({ messages, steps, done, onSend, onThumb }) {
  const [text, setText] = useState("");
  const [vote, setVote] = useState(null);
  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };
  return (
    <div className="chat">
      <div className="msgs">
        <div className="msg user">{messages[0].text}</div>
        {steps.map((s, i) => (
          <div key={i} className="msg thinking">💭 {s}</div>
        ))}
        {messages.slice(1).map((m, i) => (
          <div key={i} className={"msg " + m.role}>{m.text}</div>
        ))}
        {done && (
          <div className="thumbs">
            <button className={vote === "up" ? "picked" : ""} disabled={!!vote}
              onClick={() => { setVote("up"); onThumb(true); }}>👍</button>
            <button className={vote === "down" ? "picked" : ""} disabled={!!vote}
              onClick={() => { setVote("down"); onThumb(false); }}>👎</button>
            {vote && <span className="thanks"> Thanks for the feedback!</span>}
          </div>
        )}
      </div>
      <div className="input">
        <input value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a follow-up..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}

// The view comes from the Flagsmith flag. Visitors never choose it.
export default function App() {
  const [view, setView] = useState(null);
  useEffect(() => { ev.loadView().then(setView); }, []);
  if (!view) return <div className="app" style={{ padding: 16 }}>Loading...</div>;
  return <Experiment view={view} />;
}

function Experiment({ view }) {
  const [stepCount, setStepCount] = useState(0);
  const [showCode, setShowCode] = useState(view === "A");
  const [messages, setMessages] = useState([{ role: "user", text: script.userPrompt }]);
  const [resultShown, setResultShown] = useState(false);

  // Play the script: one thinking step per second, then the result.
  useEffect(() => {
    if (stepCount < script.thinking.length) {
      const t = setTimeout(() => setStepCount(stepCount + 1), 1000);
      return () => clearTimeout(t);
    }
    if (!resultShown) {
      setMessages((m) => [...m, { role: "agent", text: script.result }]);
      setResultShown(true);
    }
  }, [stepCount, resultShown]);

  const onSend = (text) => {
    ev.followUpSent(view);
    setMessages((m) => [...m, { role: "user", text }, { role: "agent", text: script.followUpReply }]);
  };
  const onThumb = (up) => (up ? ev.thumbsUp(view) : ev.thumbsDown(view));
  const revealCode = () => {
    ev.showCodeClicked(view);
    setShowCode(true);
  };

  const codeReady = stepCount >= script.thinking.length;
  const chat = (
    <Chat messages={messages} steps={script.thinking.slice(0, stepCount)}
      done={resultShown} onSend={onSend} onThumb={onThumb} />
  );

  if (view === "A") {
    return (
      <div className="app split">
        {chat}
        <pre className="console">{codeReady ? script.code : "Waiting for the agent..."}</pre>
      </div>
    );
  }
  return (
    <div className="app single">
      {chat}
      {codeReady && !showCode && <button className="show" onClick={revealCode}>Show code</button>}
      {codeReady && showCode && (
        <div className="reveal">
          <p>{script.explanation}</p>
          <pre className="console">{script.code}</pre>
        </div>
      )}
    </div>
  );
}
