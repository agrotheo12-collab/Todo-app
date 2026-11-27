"use client";
import { useEffect, useState } from "react";
import { getTodos, createTodo, toggleTodo, deleteTodo } from "../lib/api";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState([]);

  // Chaje tach yo lè paj la ouvri
  const loadTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Fonksyon pou ajoute
  const handleAdd = async (title, description) => {
    await createTodo(title, description);
    loadTodos(); // Rafrechi lis la
  };

  // Fonksyon pou togglé (fini/pa fini)
  const handleToggle = async (id) => {
    await toggleTodo(id);
    loadTodos();
  };

  // Fonksyon pou efase
  const handleDelete = async (id) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <main style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h1>Ma To-Do List</h1>
      <TodoForm onAdd={handleAdd} />
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </main>
  );
}