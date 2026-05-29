import { useState } from "react";

// =======================
// STYLES
// =======================
const S = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    fontFamily: "Arial",
  },

  app: {
    width: "100%",
    maxWidth: "500px",
  },

  title: {
    color: "#fff",
    textAlign: "center",
    fontSize: "42px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
  },

  button: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "10px",
    background: "#7c3aed",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },

  todo: (done) => ({
    background: done ? "#2e1065" : "rgba(255,255,255,0.1)",
    padding: "14px",
    borderRadius: "12px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
  }),

  text: (done) => ({
    textDecoration: done ? "line-through" : "none",
    opacity: done ? 0.5 : 1,
    cursor: "pointer",
  }),

  deleteBtn: {
    background: "red",
    border: "none",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

// =======================
// APP COMPONENT
// =======================
export default function App() {
  // STATE
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // ADD TODO
  function addTodo() {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
    };

    setTodos([newTodo, ...todos]);
    setText("");
  }

  // TOGGLE TODO
  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  }

  // DELETE TODO
  function deleteTodo(id) {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  }

  return (
    <div style={S.page}>
      <div style={S.app}>

        {/* TITLE */}
        <h1 style={S.title}>Todo App </h1>

        {/* INPUT */}
        <div style={S.form}>
          <input
            style={S.input}
            type="text"
            placeholder="Enter task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button style={S.button} onClick={addTodo}>
            Add
          </button>
        </div>

        {/* TODO LIST */}
        {todos.map((todo) => (
          <div key={todo.id} style={S.todo(todo.done)}>

            <span
              style={S.text(todo.done)}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>

            <button
              style={S.deleteBtn}
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}