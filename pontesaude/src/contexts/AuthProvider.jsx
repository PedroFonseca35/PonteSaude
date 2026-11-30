import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { AuthContext } from "./AuthContext";

async function buscarPerfil(userId) {
  const { data, error } = await supabase
    .from("perfis")
    .select("nome, papel")
    .eq("id", userId)
    .single();

  if (error) {
    console.error(error);
    return null;
  }
  return data;
}

export default function AuthProvider({ children }) {
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);

  
  useEffect(() => {
    supabase.auth
      .getSession()
      .then(async ({ data }) => {
        if (data.session) {
          setPerfil(await buscarPerfil(data.session.user.id));
        }
      })
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email, senha) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });
    if (error) throw error;

    const dadosPerfil = await buscarPerfil(data.user.id);
    if (!dadosPerfil) {
      await supabase.auth.signOut();
      throw new Error("PERFIL_AUSENTE");
    }
    setPerfil(dadosPerfil);
  }

  async function sair() {
    await supabase.auth.signOut();
    setPerfil(null);
  }

  return (
    <AuthContext.Provider value={{ perfil, carregando, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}