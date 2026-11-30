import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { PAPEIS_GESTAO } from "../data/constantes";

export default function LoginPage() {
  const { perfil, carregando, entrar } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);


  if (!carregando && perfil) {
    return <Navigate to={PAPEIS_GESTAO.includes(perfil.papel) ? "/admin" : "/"} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    setErro("");

    try {
      await entrar(email, senha);
    } catch (e) {
      console.error(e);
      setErro(
        e.message === "PERFIL_AUSENTE"
          ? "Seu usuário ainda não tem perfil cadastrado. Fale com a coordenação."
          : "Não foi possível entrar. Confira o e-mail e a senha."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="pagina-login">
      <p className="eyebrow">Saúde pública · Recife</p>
      <h1>Gestão que começa no território</h1>
      <p className="subtitulo">
        Entre para registrar alertas de campo e acompanhar as demandas dos Distritos Sanitários.
      </p>

      <form className="cartao" onSubmit={handleSubmit}>
        <h2 className="login-titulo">Acesse sua conta</h2>

        <label className="campo">
          E-mail institucional
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="campo">
          Senha
          <input
            type="password"
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </label>

        {erro && <p className="dica erro">{erro}</p>}

        <button type="submit" className="botao-enviar botao-largo" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </section>
  );
}