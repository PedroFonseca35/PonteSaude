import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import RotaProtegida from "./components/RotaProtegida";
import LoginPage from "./pages/LoginPage";
import RegistroPage from "./pages/RegistroPage";
import AdminPage from "./pages/AdminPage";
import { PAPEIS_GESTAO } from "./data/constantes";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<RotaProtegida />}>
          <Route path="/" element={<RegistroPage />} />
        </Route>

        <Route element={<RotaProtegida papeis={PAPEIS_GESTAO} />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Route>
    </Routes>
  );
}