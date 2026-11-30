import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RotaProtegida({ papeis }) {
  const { perfil, carregando } = useAuth();

  if (carregando) return <p className="dica">Carregando...</p>;
  if (!perfil) return <Navigate to="/login" replace />;
  if (papeis && !papeis.includes(perfil.papel)) return <Navigate to="/" replace />;

  return <Outlet />;
}