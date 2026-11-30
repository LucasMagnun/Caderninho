import { supabase } from './supabase';

export type Fiado = {
  id: string;
  cliente: string;
  descricao: string;
  valor: number;
  data: string; // AAAA-MM-DD
  pago: boolean;
  created_at?: string;
};

export type NovoFiado = Omit<Fiado, 'id' | 'created_at'>;

const TABELA = 'fiados';

// READ — lista todas as anotações (mais recentes primeiro)
export async function listarFiados(): Promise<Fiado[]> {
  const { data, error } = await supabase
    .from(TABELA)
    .select('*')
    .order('data', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map((f) => ({ ...f, valor: Number(f.valor) }));
}

// READ — busca uma anotação pelo id
export async function buscarFiado(id: string): Promise<Fiado> {
  const { data, error } = await supabase.from(TABELA).select('*').eq('id', id).single();
  if (error) throw error;
  return { ...data, valor: Number(data.valor) };
}

// CREATE — insere uma nova anotação
export async function criarFiado(fiado: NovoFiado): Promise<void> {
  const { error } = await supabase.from(TABELA).insert(fiado);
  if (error) throw error;
}

// UPDATE — altera uma anotação existente
export async function atualizarFiado(id: string, fiado: NovoFiado): Promise<void> {
  const { error } = await supabase.from(TABELA).update(fiado).eq('id', id);
  if (error) throw error;
}

// DELETE — exclui uma anotação
export async function excluirFiado(id: string): Promise<void> {
  const { error } = await supabase.from(TABELA).delete().eq('id', id);
  if (error) throw error;
}
