import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cores, fontes } from '../theme';

type Props = { titulo: string; voltar?: boolean };

export function Header({ titulo, voltar = true }: Props) {
  const insets = useSafeAreaInsets();

  function aoVoltar() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
      {voltar ? (
        <Pressable onPress={aoVoltar} hitSlop={12} accessibilityRole="button" accessibilityLabel="Voltar">
          <Ionicons name="chevron-back" size={26} color={cores.onPrimary} />
        </Pressable>
      ) : null}
      <Text style={styles.titulo}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: cores.primary,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titulo: { fontFamily: fontes.bold, fontSize: 20, color: cores.onPrimary },
});
