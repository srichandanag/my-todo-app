export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.done ? "done" : ""}`}>
      <div
        className={`check ${todo.done ? "checked" : ""}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.done ? "✓" : ""}
      </div>

      <span className={`todo-text ${todo.done ? "done-text" : ""}`}>
        {todo.text}
      </span>

      <button className="del-btn" onClick={() => onDelete(todo.id)}>
        ×
      </button>
    </div>
  );
}