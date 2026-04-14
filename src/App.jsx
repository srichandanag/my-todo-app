import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, done: false }]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setTodos(todos.filter((t) => !t.done));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "all") return true;
    if (filter === "done") return t.done;
    return !t.done;
  });

  return (
    <div className="app">
      <h1>TODO</h1>

      <TodoInput onAdd={addTodo} />
      <TodoFilter current={filter} onChange={setFilter} />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      <div className="footer">
        <span>{todos.filter((t) => !t.done).length} left</span>
        <button className="clear-btn" onClick={clearDone}>
          clear done
        </button>
      </div>
    </div>
  );
}