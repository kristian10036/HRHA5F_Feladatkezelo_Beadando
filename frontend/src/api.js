import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Azonosítás
export const register = (data) => api.post("/azonositas/regisztracio", data);
export const login = (data) => api.post("/azonositas/bejelentkezes", data);
export const getMe = () => api.get("/azonositas/profil");

// Feladatok
export const listTasks = (params) => api.get("/feladatok", { params });
export const createTask = (data) => api.post("/feladatok", data);
export const getTask = (id) => api.get(`/feladatok/${id}`);
export const updateTask = (id, data) => api.put(`/feladatok/${id}`, data);
export const deleteTask = (id) => api.delete(`/feladatok/${id}`);
export const updateTaskStatus = (id, status) =>
  api.patch(`/feladatok/${id}/allapot`, { status });

// Statisztika
export const getStatsSummary = () => api.get("/statisztika/osszefoglalo");
export const getRecentActivity = () => api.get("/statisztika/legutobbi");
