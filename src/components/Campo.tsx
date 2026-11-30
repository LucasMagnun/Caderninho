import { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View } from 'react-native';
import { cores, fontes } from '../theme';

type Props = TextInputProps & {
  rotulo: string;
  prefixo?: string;
  erro?: string;
};

export function Campo({ rotulo, prefixo, erro, style, onFocus, onBlur, ...input }: Props) {
  const [focado, setFocado] = useState(false);
  const corBorda = erro ? cores.danger : focado ? cores.primary : cores.border;
  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <View style={[styles.caixa, { borderColor: corBorda }]}>
        {prefixo ? <Text style={styles.prefixo}>{prefixo}</Text> : null}
        <TextInput
          placeholderTextColor={cores.muted}
          style={[styles.input, style]}
          accessibilityLabel={rotulo}
          onFocus={(e) => {
            setFocado(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocado(false);
            onBlur?.(e);
          }}
          {...input}
        />
      </View>
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

// O navegador desenha um contorno preto no campo focado; removemos aqui
const semContornoWeb = { outlineStyle: 'none' } as unknown as TextStyle;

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
    gap: 8,
  },
  prefixo: { fontFamily: fontes.medium, fontSize: 16, color: cores.muted },
  input: {
    flex: 1,
    fontFamily: fontes.regular,
    fontSize: 16,
    color: cores.text,
    paddingVertical: 12,
    // Remove o contorno padrão do navegador; o destaque fica na borda da caixa
    ...(Platform.OS === 'web' ? semContornoWeb : null),
  },
  erro: { fontFamily: fontes.regular, fontSize: 12, color: cores.danger },
});
