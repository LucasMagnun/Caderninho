import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { isoParaBr } from '../lib/formato';
import { cores, fontes } from '../theme';
import { Calendario } from './Calendario';

type Props = {
  rotulo: string;
  valor: string; // AAAA-MM-DD
  onChange: (iso: string) => void;
};

export function CampoData({ rotulo, valor, onChange }: Props) {
  const [aberto, setAberto] = useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <Pressable
        onPress={() => setAberto(true)}
        accessibilityRole="button"
        accessibilityLabel={`${rotulo}: ${isoParaBr(valor)}. Toque para escolher outra data`}
        style={({ pressed }) => [styles.caixa, (pressed || aberto) && { borderColor: cores.primary }]}
      >
        <Text style={styles.valor}>{isoParaBr(valor)}</Text>
        <Ionicons name="calendar-outline" size={22} color={cores.primary} />
      </Pressable>
      {/* key força o calendário a abrir no mês da data escolhida */}
      <Calendario key={`${valor}-${aberto}`} visivel={aberto} valor={valor} onSelecionar={onChange} onFechar={() => setAberto(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  rotulo: { fontFamily: fontes.semibold, fontSize: 14, color: cores.text },
  caixa: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: cores.border,
    backgroundColor: cores.surface,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  valor: { fontFamily: fontes.regular, fontSize: 16, color: cores.text },
});
