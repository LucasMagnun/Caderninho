import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Platform, Pressable, StyleSheet, Text, TextInput, TextStyle, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CardFiado } from '../../components/CardFiado';
import { Header } from '../../components/Header';
import { Fiado, listarFiados } from '../../lib/fiados';
import { cores, fontes } from '../../theme';

type Filtro = 'todas' | 'aberto' | 'pagas';
const FILTROS: { id: Filtro; rotulo: string }[] = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'aberto', rotulo: 'Em aberto' },
  { id: 'pagas', rotulo: 'Pagas' },
];

// READ — tela de listagem
export default function ListaAnotacoes() {
  const insets = useSafeAreaInsets();
  const [fiados, setFiados] = useState<Fiado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('todas');

  const carregar = useCallback(() => {
    setCarregando(true);
    listarFiados()
      .then((lista) => {
        setFiados(lista);
        setErro(false);
      })
      .catch(() => setErro(true))
      .finally(() => setCarregando(false));
  }, []);

  // Recarrega ao voltar do cadastro/edição
  useFocusEffect(carregar);

  const termo = busca.trim().toLowerCase();
  const visiveis = fiados.filter((f) => {
    if (filtro === 'aberto' && f.pago) return false;
    if (filtro === 'pagas' && !f.pago) return false;
    return !termo || f.cliente.toLowerCase().includes(termo);
  });

  return (
    <View style={styles.tela}>
      <Header titulo="Anotações" />

      <FlatList
        data={visiveis}
        keyExtractor={(f) => f.id}
        contentContainerStyle={[styles.lista, { paddingBottom: insets.bottom + 110 }]}
        keyboardShouldPersistTaps="handled"
        refreshing={carregando && fiados.length > 0}
        onRefresh={carregar}
        ListHeaderComponent={
          <View style={{ gap: 12, marginBottom: 4 }}>
            <View style={styles.busca}>
              <Ionicons name="search" size={20} color={cores.muted} />
              <TextInput
                placeholder="Buscar cliente..."
                placeholderTextColor={cores.muted}
                value={busca}
                onChangeText={setBusca}
                style={styles.buscaInput}
                accessibilityLabel="Buscar cliente"
              />
            </View>
            <View style={styles.filtros}>
              {FILTROS.map((f) => {
                const ativo = f.id === filtro;
                return (
                  <Pressable
                    key={f.id}
                    onPress={() => setFiltro(f.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: ativo }}
                    style={[styles.filtro, ativo && styles.filtroAtivo]}
                  >
                    <Text style={[styles.filtroTexto, ativo && { color: cores.onPrimary }]}>{f.rotulo}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        }
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator color={cores.primary} style={{ marginTop: 40 }} />
          ) : (
            <Text style={styles.vazio}>
              {erro
                ? 'Não foi possível carregar as anotações. Puxe para tentar de novo.'
                : fiados.length === 0
                  ? 'Nenhuma anotação ainda. Toque no + para criar a primeira.'
                  : 'Nenhuma anotação encontrada.'}
            </Text>
          )
        }
        renderItem={({ item }) => (
          <CardFiado
            fiado={item}
            onPress={() => router.push({ pathname: '/anotacoes/[id]', params: { id: item.id } })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />

      <Pressable
        onPress={() => router.push('/anotacoes/nova')}
        accessibilityRole="button"
        accessibilityLabel="Nova anotação"
        style={({ pressed }) => [styles.fab, { bottom: insets.bottom + 34 }, pressed && { opacity: 0.85 }]}
      >
        <Ionicons name="add" size={32} color={cores.onPrimary} />
      </Pressable>
    </View>
  );
}

// O navegador desenha um contorno preto no campo focado; removemos aqui
const semContornoWeb = { outlineStyle: 'none' } as unknown as TextStyle;

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.bg },
  lista: { padding: 20, gap: 0 },
  busca: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: cores.surface,
    borderWidth: 1.5,
    borderColor: cores.border,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  buscaInput: {
    flex: 1,
    fontFamily: fontes.regular,
    fontSize: 15,
    color: cores.text,
    paddingVertical: 10,
    ...(Platform.OS === 'web' ? semContornoWeb : null),
  },
  filtros: { flexDirection: 'row', gap: 8 },
  filtro: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: cores.border,
    backgroundColor: cores.surface,
  },
  filtroAtivo: { backgroundColor: cores.primary, borderColor: cores.primary },
  filtroTexto: { fontFamily: fontes.semibold, fontSize: 14, color: cores.text },
  vazio: { fontFamily: fontes.regular, fontSize: 14, color: cores.muted, textAlign: 'center', marginTop: 40 },
  fab: {
    position: 'absolute',
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: cores.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
