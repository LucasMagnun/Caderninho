// R$ 1.245,90
export function formatarMoeda(valor: number): string {
  const [inteiro, centavos] = valor.toFixed(2).split('.');
  return `R$ ${inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${centavos}`;
}

// "32,50" ou "1.245,90" -> 32.5 / 1245.9 (retorna NaN se inválido)
export function lerMoeda(texto: string): number {
  const limpo = texto.replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.');
  if (!limpo) return NaN;
  return Number(limpo);
}

// Máscara enquanto digita: aceita só números e preenche da direita (centavos)
// "3" -> "0,03" | "3250" -> "32,50" | "124590" -> "1.245,90"
export function mascararMoeda(texto: string): string {
  const digitos = texto.replace(/\D/g, '').replace(/^0+/, '').slice(0, 9);
  if (!digitos) return '';
  const completo = digitos.padStart(3, '0');
  const inteiro = completo.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${inteiro},${completo.slice(-2)}`;
}

// 32.5 -> "32,50" (para preencher o campo na edição)
export function moedaParaCampo(valor: number): string {
  return mascararMoeda(valor.toFixed(2));
}

// AAAA-MM-DD -> DD/MM/AAAA
export function isoParaBr(iso: string): string {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

// DD/MM/AAAA -> AAAA-MM-DD (retorna null se a data não existir)
export function brParaIso(br: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(br.trim());
  if (!m) return null;
  const [, d, mes, a] = m;
  const data = new Date(Number(a), Number(mes) - 1, Number(d));
  if (
    data.getFullYear() !== Number(a) ||
    data.getMonth() !== Number(mes) - 1 ||
    data.getDate() !== Number(d)
  ) {
    return null;
  }
  return `${a}-${mes}-${d}`;
}

// Máscara enquanto digita: 29112026 -> 29/11/2026
export function mascararData(texto: string): string {
  const n = texto.replace(/\D/g, '').slice(0, 8);
  if (n.length <= 2) return n;
  if (n.length <= 4) return `${n.slice(0, 2)}/${n.slice(2)}`;
  return `${n.slice(0, 2)}/${n.slice(2, 4)}/${n.slice(4)}`;
}

export function hojeBr(): string {
  const h = new Date();
  const d = String(h.getDate()).padStart(2, '0');
  const m = String(h.getMonth() + 1).padStart(2, '0');
  return `${d}/${m}/${h.getFullYear()}`;
}

// Data de hoje em AAAA-MM-DD (fuso do aparelho)
export function hojeIso(): string {
  const h = new Date();
  return `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, '0')}-${String(h.getDate()).padStart(2, '0')}`;
}
