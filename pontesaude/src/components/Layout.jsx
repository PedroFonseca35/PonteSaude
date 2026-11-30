import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { APP_NOME, APP_SUBTITULO } from "../config/app";
import { useAuth } from "../contexts/AuthContext";
import { PAPEIS_GESTAO } from "../data/constantes";

export default function Layout() {
  const { perfil, sair } = useAuth();
  const navigate = useNavigate();

  async function handleSair() {
    await sair();
    navigate("/login");
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-esquerda">
          <span className="logo">{APP_NOME}</span>
          {perfil && (
            <nav>
              <NavLink to="/" end>
                Coleta de Campo
              </NavLink>
              {PAPEIS_GESTAO.includes(perfil.papel) && (
                <NavLink to="/admin">Painel Integrado</NavLink>
              )}
            </nav>
          )}
        </div>

        {perfil && (
          <div className="usuario">
            <span>{perfil.nome}</span>
            <button className="botao-secundario" onClick={handleSair}>
              Sair
            </button>
          </div>
        )}
      </header>

      <main className="conteudo">
        <Outlet />
      </main>

      <footer className="rodape">
        {APP_NOME} | {APP_SUBTITULO}
      </footer>
    </>
  );
}