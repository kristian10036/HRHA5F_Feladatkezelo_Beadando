import { Routes, Route, Navigate } from "react-router-dom";
import Bejelentkezes from "./pages/Login";
import Regisztracio from "./pages/Register";
import Vezerlopult from "./pages/Dashboard";
import Feladatok from "./pages/Tasks";
import FeladatUrlap from "./pages/TaskForm";

function VedettUtvonal({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/bejelentkezes" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/bejelentkezes" element={<Bejelentkezes />} />
      <Route path="/regisztracio" element={<Regisztracio />} />
      <Route path="/vezerlopult" element={<VedettUtvonal><Vezerlopult /></VedettUtvonal>} />
      <Route path="/feladatok" element={<VedettUtvonal><Feladatok /></VedettUtvonal>} />
      <Route path="/feladatok/uj" element={<VedettUtvonal><FeladatUrlap /></VedettUtvonal>} />
      <Route path="/feladatok/:id/szerkesztes" element={<VedettUtvonal><FeladatUrlap /></VedettUtvonal>} />
      <Route path="*" element={<Navigate to="/vezerlopult" />} />
    </Routes>
  );
}
