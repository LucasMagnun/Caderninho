import { StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../theme';

export function StatusChip({ pago }: { pago: boolean }) {
  return (
    <View style={[styles.chip, { backgroundColor: pago ? cores.successBg : cores.warnBg }]}>
      <Text style={[styles.texto, { color: pago ? cores.success : cores.warn }]}>
        {pago ? 'Pago' : 'Em aberto'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, alignSelf: 'flex-end' },
  texto: { fontFamily: fontes.semibold, fontSize: 12 },
});
