import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await register(form);
      localStorage.setItem("token", res.data.token);
      navigate("/vezerlopult");
    } catch (err) {
      setError(err.response?.data?.detail || "Sikertelen regisztráció");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-zinc-900 rounded-xl border border-zinc-800">
        <h1 className="text-2xl font-bold mb-6 text-white">Regisztráció</h1>
        {error && <p className="text-red-400 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Név"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="E-mail-cím"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Jelszó (legalább 6 karakter)"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            minLength={6}
            required
          />
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
          >
            Fiók létrehozása
          </button>
        </form>
        <p className="mt-4 text-zinc-400 text-sm">
          Már van fiókod? {" "}
          <Link to="/bejelentkezes" className="text-orange-400 hover:underline">
            Bejelentkezés
          </Link>
        </p>
      </div>
    </div>
  );
}
