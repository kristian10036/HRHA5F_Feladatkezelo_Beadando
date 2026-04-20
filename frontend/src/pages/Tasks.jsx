import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { listTasks, deleteTask, updateTaskStatus } from "../api";

export default function Tasks() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: "", priority: "", search: "" });

  const load = () => {
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.priority) params.priority = filters.priority;
    if (filters.search) params.search = filters.search;
    listTasks(params)
      .then((r) => setTasks(r.data))
      .catch(() => navigate("/bejelentkezes"));
  };

  useEffect(() => { load(); }, [filters]);

  const handleDelete = async (id) => {
    if (confirm("Biztosan törölni szeretnéd ezt a feladatot?")) {
      await deleteTask(id);
      load();
    }
  };

  const handleStatusChange = async (id, status) => {
    await updateTaskStatus(id, status);
    load();
  };

  const statusLabel = { teendo: "Teendő", folyamatban: "Folyamatban", kesz: "Kész" };
  const priorityLabel = { magas: "Magas", kozepes: "Közepes", alacsony: "Alacsony" };

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Feladatok</h1>
        <div className="flex gap-3 flex-wrap justify-end">
          <Link to="/vezerlopult" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm">
            Vezérlőpult
          </Link>
          <Link to="/feladatok/uj" className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-semibold">
            Új feladat
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Keresés a feladatok között..."
          className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm flex-1 min-w-[150px]"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">Minden állapot</option>
          <option value="teendo">Teendő</option>
          <option value="folyamatban">Folyamatban</option>
          <option value="kesz">Kész</option>
        </select>
        <select
          className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm"
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">Minden prioritás</option>
          <option value="magas">Magas</option>
          <option value="kozepes">Közepes</option>
          <option value="alacsony">Alacsony</option>
        </select>
      </div>

      {tasks.length === 0 ? (
        <p className="text-zinc-500">Nincs megjeleníthető feladat.</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1">
                <p className="text-white font-medium">{task.title}</p>
                {task.description && (
                  <p className="text-zinc-400 text-sm mt-0.5 line-clamp-1">{task.description}</p>
                )}
                {task.dueDate && (
                  <p className="text-zinc-500 text-xs mt-1">Határidő: {new Date(task.dueDate).toLocaleDateString('hu-HU')}</p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                  className="text-xs px-2 py-1 rounded bg-zinc-800 border border-zinc-700 text-white"
                >
                  <option value="teendo">Teendő</option>
                  <option value="folyamatban">Folyamatban</option>
                  <option value="kesz">Kész</option>
                </select>
                <span className={`text-xs px-2 py-1 rounded-full bg-zinc-800 ${
                  task.priority === "magas" ? "text-red-400" : task.priority === "kozepes" ? "text-yellow-400" : "text-zinc-400"
                }`}>
                  {priorityLabel[task.priority] || task.priority}
                </span>
                <Link to={`/feladatok/${task.id}/szerkesztes`} className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300">
                  Szerkesztés
                </Link>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-red-900 text-red-400"
                >
                  Törlés
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
