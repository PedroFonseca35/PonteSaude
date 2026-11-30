import { supabase } from "./supabase";

function deBanco(linha) {
  return {
    id: linha.id,
    distrito: linha.distrito,
    bairro: linha.bairro,
    tipoAlerta: linha.tipo_alerta,
    prioridade: linha.prioridade,
    status: linha.status,
    referencia: linha.referencia,
    descricao: linha.descricao,
    dataCriacao: linha.data_criacao,
  };
}

export async function listarOcorrencias() {
  const { data, error } = await supabase
    .from("ocorrencias")
    .select("*")
    .order("data_criacao", { ascending: false });

  if (error) throw error;
  return data.map(deBanco);
}

export async function criarOcorrencia(o) {
  const { error } = await supabase.from("ocorrencias").insert({
    distrito: o.distrito,
    bairro: o.bairro,
    tipo_alerta: o.tipoAlerta,
    prioridade: o.prioridade,
    referencia: o.referencia,
    descricao: o.descricao,
  });

  if (error) throw error;
}

export async function atualizarStatus(id, status) {
  const { data, error } = await supabase
    .from("ocorrencias")
    .update({ status })
    .eq("id", id)
    .select("id");

  if (error) throw error;
  if (!data || data.length === 0) throw new Error("Sem permissão para alterar este status.");
}