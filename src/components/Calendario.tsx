import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../theme';
import { Botao } from './Botao';

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];
const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const doisDigitos = (n: number) => String(n).padStart(2, '0');
const paraIso = (ano: number, mes: number, dia: number) => `${ano}-${doisDigitos(mes + 1)}-${doisDigitos(dia)}`;

type Props = {
  visivel: boolean;
  valor: string; // AAAA-MM-DD
  onSelecionar: (iso: string) => void;
  onFechar: () => void;
};

// Calendário próprio: funciona igual no Android, no iOS e na web
export function Calendario({ visivel, valor, onSelecionar, onFechar }: Props) {
  const [anoSel, mesSel] = valor.split('-').map(Number);
  const [ano, setAno] = useState(anoSel);
  const [mes, setMes] = useState(mesSel - 1); // 0 a 11

  const hoje = new Date();
  const hojeIso = paraIso(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const celulas: (number | null)[] = [
    ...Array<null>(primeiroDiaSemana).fill(null),
    ...Array.from({ length: diasNoMes }, (_, i) => i + 1),
  ];
  while (celulas.length % 7 !== 0) celulas.push(null);

  function mudarMes(delta: number) {
    const d = new Date(ano, mes + delta, 1);
    setAno(d.getFullYear());
    setMes(d.getMonth());
  }

  function escolher(iso: string) {
    onSelecionar(iso);
    onFechar();
  }

  return (
    <Modal transparent visible={visivel} animationType="fade" onRequestClose={onFechar}>
      <Pressable style={styles.fundo} onPress={onFechar} accessibilityLabel="Fechar calendário">
        {/* Pressable interno impede que o toque no calendário feche o modal */}
        <Pressable style={styles.caixa} onPress={() => {}}>
          <View style={styles.topo}>
            <Pressable onPress={() => mudarMes(-1)} style={styles.seta} accessibilityLabel="Mês anterior" hitSlop={8}>
              <Ionicons name="chevron-back" size={22} color={cores.text} />
            </Pressable>
            <Text style={styles.titulo}>{MESES[mes]} de {ano}</Text>
            <Pressable onPress={() => mudarMes(1)} style={styles.seta} accessibilityLabel="Próximo mês" hitSlop={8}>
              <Ionicons name="chevron-forward" size={22} color={cores.text} />
            </Pressable>
          </View>

          <View style={styles.grade}>
            {DIAS_SEMANA.map((d, i) => (
              <View key={`s${i}`} style={styles.celula}>
                <Text style={styles.semana}>{d}</Text>
              </View>
            ))}
            {celulas.map((dia, i) => {
              if (dia === null) return <View key={`v${i}`} style={styles.celula} />;
              const iso = paraIso(ano, mes, dia);
              const selecionado = iso === valor;
              const ehHoje = iso === hojeIso;
              return (
                <View key={iso} style={styles.celula}>
                  <Pressable
                    onPress={() => escolher(iso)}
                    accessibilityRole="button"
                    accessibilityLabel={`${dia} de ${MESES[mes]} de ${ano}`}
                    accessibilityState={{ selected: selecionado }}
                    style={[styles.dia, ehHoje && styles.diaHoje, selecionado && styles.diaSelecionado]}
                  >
                    <Text style={[styles.diaTexto, ehHoje && { color: cores.primary }, selecionado && { color: cores.onPrimary }]}>
                      {dia}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </View>

          <View style={styles.acoes}>
            <Botao rotulo="Cancelar" tipo="texto" onPress={onFechar} estilo={{ flex: 1 }} />
            <Botao rotulo="Hoje" tipo="secundario" onPress={() => escolher(hojeIso)} estilo={{ flex: 1 }} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 20 },
  caixa: {
    backgroundColor: cores.surface,
    borderRadius: 20,
    padding: 16,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    gap: 8,
  },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seta: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  titulo: { fontFamily: fontes.bold, fontSize: 17, color: cores.text },
  grade: { flexDirection: 'row', flexWrap: 'wrap' },
  celula: { width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  semana: { fontFamily: fontes.semibold, fontSize: 13, color: cores.muted },
  dia: { width: '88%', height: '88%', borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  diaHoje: { borderWidth: 1.5, borderColor: cores.primary },
  diaSelecionado: { backgroundColor: cores.primary, borderColor: cores.primary },
  diaTexto: { fontFamily: fontes.medium, fontSize: 15, color: cores.text },
  acoes: { flexDirection: 'row', gap: 12, marginTop: 4 },
});
