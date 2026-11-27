"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { updateTodo } from "../../../lib/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function EditTodo() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Chaje tach la pou ranpli chan yo
  useEffect(() => {
    axios.get(`${API_URL}/todos/${id}`).then((res) => {
      setTitle(res.data.title);
      setDescription(res.data.description || "");
    });
  }, [id]);

  // Sove chanjman yo
  const handleSave = async (e) => {
    e.preventDefault();
    await updateTodo(id, title, description);
    router.push("/"); // Retounen sou paj akèy la
  };

  return (
    <main style={{ maxWidth: 500, margin: "2rem auto", padding: "1rem" }}>
      <h2>Modifier la tâche</h2>
      <form onSubmit={handleSave}>
        <div>
          <label>Titre</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <button type="submit">Enregistrer</button>
        <button type="button" onClick={() => router.push("/")}>Annuler</button>
      </form>
    </main>
  );
}