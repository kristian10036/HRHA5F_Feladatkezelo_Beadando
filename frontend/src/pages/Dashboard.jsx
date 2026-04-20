import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getStatsSummary, getRecentActivity } from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    getStatsSummary()
      .then((r) => setSummary(r.data))
      .catch(() => navigate("/bejelentkezes"));
    getRecentActivity().then((r) => setRecent(r.data));
  }, []);

  const statusColor = { teendo: "zinc-400", folyamatban: "blue-400", kesz: "green-400" };
  const priorityColor = { magas: "red-400", kozepes: "yellow-400", alacsony: "zinc-400" };
  const statusLabel = { teendo: "Teendő", folyamatban: "Folyamatban", kesz: "Kész" };
  const priorityLabel = { magas: "Magas", kozepes: "Közepes", alacsony: "Alacsony" };

  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Vezérlőpult</h1>
        <div className="flex gap-3 flex-wrap justify-end">
          <Link to="/feladatok" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm">
            Feladatok
          </Link>
          <Link to="/feladatok/uj" className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-semibold">
            Új feladat
          </Link>
          <button
            onClick={() => { localStorage.removeItem("token"); navigate("/bejelentkezes"); }}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-sm"
          >
            Kijelentkezés
          </button>
        </div>
      </div>

      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: "Összesen", value: summary.total, color: "text-white" },
            { label: "Teendő", value: summary.teendo, color: "text-zinc-400" },
            { label: "Folyamatban", value: summary.folyamatban, color: "text-blue-400" },
            { label: "Kész", value: summary.kesz, color: "text-green-400" },
            { label: "Magas prioritás", value: summary.magasPrioritas, color: "text-red-400" },
            { label: "Lejárt", value: summary.lejart, color: "text-orange-400" },
          ].map((stat) => (
            <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-zinc-500 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Legutóbbi tevékenységek</h2>
        {recent.length === 0 ? (
          <p className="text-zinc-500">Még nincs feladat. <Link to="/feladatok/uj" className="text-orange-400 hover:underline">Hozz létre egyet</Link>.</p>
        ) : (
          <div className="space-y-3">
            {recent.map((task) => (
              <div key={task.id} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
                <div>
                  <p className="text-white font-medium">{task.title}</p>
                  <p className="text-zinc-500 text-xs mt-0.5">{new Date(task.updatedAt).toLocaleString('hu-HU')}</p>
                </div>
                <div className="flex gap-2 flex-wrap justify-end">
                  <span className={`text-xs px-2 py-1 rounded-full bg-zinc-800 text-${statusColor[task.status] || "zinc-400"}`}>
                    {statusLabel[task.status] || task.status}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full bg-zinc-800 text-${priorityColor[task.priority] || "zinc-400"}`}>
                    {priorityLabel[task.priority] || task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
