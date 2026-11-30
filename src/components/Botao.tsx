import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { cores, fontes } from '../theme';

type Tipo = 'primario' | 'secundario' | 'perigo' | 'perigoSolido' | 'texto';

type Props = {
  rotulo: string;
  onPress: () => void;
  tipo?: Tipo;
  carregando?: boolean;
  desabilitado?: boolean;
  estilo?: ViewStyle;
};

const visual: Record<Tipo, { fundo: string; borda?: string; texto: string }> = {
  primario: { fundo: cores.primary, texto: cores.onPrimary },
  secundario: { fundo: cores.surface, borda: cores.primary, texto: cores.primary },
  perigo: { fundo: cores.surface, borda: cores.danger, texto: cores.danger },
  perigoSolido: { fundo: cores.danger, texto: cores.onPrimary },
  texto: { fundo: 'transparent', texto: cores.muted },
};

export function Botao({ rotulo, onPress, tipo = 'primario', carregando, desabilitado, estilo }: Props) {
  const v = visual[tipo];
  const inativo = desabilitado || carregando;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={inativo}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: v.fundo, borderColor: v.borda ?? 'transparent', borderWidth: v.borda ? 1.5 : 0 },
        pressed && { opacity: 0.85 },
        inativo && { opacity: 0.6 },
        estilo,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={v.texto} />
      ) : (
        <Text style={[styles.texto, { color: v.texto }]}>{rotulo}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 56, // área de toque acima dos 44px recomendados
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  texto: { fontFamily: fontes.semibold, fontSize: 16 },
});
