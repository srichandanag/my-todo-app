export default function TodoFilter({ current, onChange }) {
  return (
    <div className="filters">
      {["all", "active", "done"].map((f) => (
        <button
          key={f}
          className={`filter-btn ${current === f ? "active" : ""}`}
          onClick={() => onChange(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}