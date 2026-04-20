import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await login(form);
      localStorage.setItem("token", res.data.token);
      navigate("/vezerlopult");
    } catch (err) {
      setError(err.response?.data?.detail || "Sikertelen bejelentkezés");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-zinc-900 rounded-xl border border-zinc-800">
        <h1 className="text-2xl font-bold mb-6 text-white">Bejelentkezés</h1>
        {error && <p className="text-red-400 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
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
            placeholder="Jelszó"
            className="w-full px-4 py-2 bg-zinc-800 rounded-lg border border-zinc-700 text-white"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
          >
            Belépés
          </button>
        </form>
        <p className="mt-4 text-zinc-400 text-sm">
          Még nincs fiókod? {" "}
          <Link to="/regisztracio" className="text-orange-400 hover:underline">
            Regisztráció
          </Link>
        </p>
      </div>
    </div>
  );
}
