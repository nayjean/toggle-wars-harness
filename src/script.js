// The scripted "agent" conversation. Both views render this same data.
export const script = {
  userPrompt: "Build me a to-do app",
  thinking: [
    "Understanding the request: a simple to-do app.",
    "Planning: a list, an input box, add and delete.",
    "Writing the component...",
  ],
  code: `import { useState } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setTodos([...todos, text]);
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => setTodos(todos.filter((_, j) => j !== i))}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  explanation: "This keeps a list of tasks in memory. Typing and pressing Add puts a task on the list, and x removes it.",
  result: "Done! Your to-do app is ready. You can add and delete tasks. Want me to change anything?",
  followUpReply: "Sure, I'll take care of that next. (Scripted reply)",
};
