
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import OrdemServico from "./pages/OrdemServico";
import { useAuth } from "./contexts/AuthContext";

export default function App() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={token ? <OrdemServico /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
