import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Fiado } from '../lib/fiados';
import { formatarMoeda, isoParaBr } from '../lib/formato';
import { cores, fontes } from '../theme';
import { StatusChip } from './StatusChip';

type Props = { fiado: Fiado; onPress: () => void };

export function CardFiado({ fiado, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Editar anotação de ${fiado.cliente}`}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={[styles.barra, { backgroundColor: fiado.pago ? cores.success : cores.accent }]} />
      <View style={styles.conteudo}>
        <View style={styles.info}>
          <Text style={styles.cliente} numberOfLines={1}>{fiado.cliente}</Text>
          <Text style={styles.descricao} numberOfLines={1}>{fiado.descricao}</Text>
          <Text style={styles.data}>{isoParaBr(fiado.data)}</Text>
        </View>
        <View style={styles.direita}>
          <Text style={styles.valor}>{formatarMoeda(fiado.valor)}</Text>
          <StatusChip pago={fiado.pago} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: cores.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.border,
    overflow: 'hidden',
  },
  barra: { width: 6 },
  conteudo: { flex: 1, flexDirection: 'row', padding: 14, paddingHorizontal: 16, gap: 12 },
  info: { flex: 1, gap: 4 },
  cliente: { fontFamily: fontes.bold, fontSize: 16, color: cores.text },
  descricao: { fontFamily: fontes.regular, fontSize: 13, color: cores.muted },
  data: { fontFamily: fontes.regular, fontSize: 12, color: cores.muted },
  direita: { justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 },
  valor: { fontFamily: fontes.bold, fontSize: 16, color: cores.text },
});
