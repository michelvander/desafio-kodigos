
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ServiceOrder from "./pages/ServiceOrder";
import { useAuth } from "./contexts/AuthContext";

export default function App() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/os" element={token ? <ServiceOrder /> : <Navigate to="/login" />} />
      <Route
        path="/"
        element={token ? <ServiceOrder /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
