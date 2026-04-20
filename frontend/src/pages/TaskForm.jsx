import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { createTask, getTask, updateTask } from "../api";

export default function TaskForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "teendo",
    priority: "kozepes",
    due_date: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      getTask(id).then((r) => {
        const t = r.data;
        setForm({
          title: t.title,
          description: t.description || "",
          status: t.status,
          priority: t.priority,
          due_date: t.dueDate ? t.dueDate.slice(0, 16) : "",
        });
      }).catch(() => navigate("/bejelentkezes"));
    }
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        ...form,
        due_date: form.due_date ? new Date(form.due_date).toISOString() : null,
      };
      if (isEdit) {
        await updateTask(id, payload);
      } else {
        await createTask(payload);
      }
      navigate("/feladatok");
    } catch (err) {
      setError(err.response?.data?.detail || "Sikertelen mentés");
    }
  }

  return (
    <div className="min-h-screen p-6 max-w-xl mx-auto">
      <div className="mb-6">
        <Link to="/feladatok" className="text-zinc-400 hover:text-white text-sm">
          Vissza a feladatokhoz
        </Link>
        <h1 className="text-2xl font-bold text-white mt-2">
          {isEdit ? "Feladat szerkesztése" : "Új feladat"}
        </h1>
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-zinc-400 text-sm mb-1">Cím</label>
          <input
            type="text"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-zinc-400 text-sm mb-1">Leírás</label>
          <textarea
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-zinc-400 text-sm mb-1">Állapot</label>
            <select
              className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="teendo">Teendő</option>
              <option value="folyamatban">Folyamatban</option>
              <option value="kesz">Kész</option>
            </select>
          </div>
          <div>
            <label className="block text-zinc-400 text-sm mb-1">Prioritás</label>
            <select
              className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="magas">Magas</option>
              <option value="kozepes">Közepes</option>
              <option value="alacsony">Alacsony</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-zinc-400 text-sm mb-1">Határidő</label>
          <input
            type="datetime-local"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.due_date}
            onChange={(e) => setForm({ ...form, due_date: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
        >
          {isEdit ? "Módosítások mentése" : "Feladat létrehozása"}
        </button>
      </form>
    </div>
  );
}
