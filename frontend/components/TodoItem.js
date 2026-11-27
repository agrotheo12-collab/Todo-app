"use client";
import Link from "next/link";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={{
      display: "flex", alignItems: "center",
      gap: "0.75rem", padding: "0.5rem 0",
      borderBottom: "1px solid #eee"
    }}>
      <input type="checkbox" checked={todo.completed} onChange={onToggle} />
      <span style={{
        flex: 1,
        textDecoration: todo.completed ? "line-through" : "none"
      }}>
        {todo.title}
      </span>
      <Link href={`/edit/${todo.id}`}>Modifier</Link>
      <button onClick={onDelete} style={{ color: "red" }}>X</button>
    </li>
  );
}