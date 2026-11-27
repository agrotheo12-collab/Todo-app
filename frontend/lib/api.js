import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// 1. Li tout tach yo
export const getTodos = async () => {
  const res = await axios.get(`${API_URL}/todos`);
  return res.data;
};

// 2. Kreye yon nouvo tach
export const createTodo = async (title, description) => {
  const res = await axios.post(`${API_URL}/todos`, { title, description });
  return res.data;
};

// 3. Modifye yon tach
export const updateTodo = async (id, title, description) => {
  const res = await axios.put(`${API_URL}/todos/${id}`, { title, description });
  return res.data;
};

// 4. Invese eta tach la (fini / pa fini)
export const toggleTodo = async (id) => {
  const res = await axios.patch(`${API_URL}/todos/${id}/toggle`);
  return res.data;
};

// 5. Efase yon tach
export const deleteTodo = async (id) => {
  await axios.delete(`${API_URL}/todos/${id}`);
};