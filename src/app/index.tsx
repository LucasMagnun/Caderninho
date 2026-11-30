import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Botao } from '../components/Botao';
import { Fiado, listarFiados } from '../lib/fiados';
import { formatarMoeda } from '../lib/formato';
import { cores, fontes } from '../theme';

export default function Home() {
  const insets = useSafeAreaInsets();
  const [fiados, setFiados] = useState<Fiado[] | null>(null);
  const [erro, setErro] = useState(false);

  // Recarrega os números sempre que a tela volta a ficar visível
  useFocusEffect(
    useCallback(() => {
      listarFiados()
        .then((lista) => {
          setFiados(lista);
          setErro(false);
        })
        .catch(() => setErro(true));
    }, [])
  );

  const emAberto = (fiados ?? []).filter((f) => !f.pago);
  const totalReceber = emAberto.reduce((soma, f) => soma + f.valor, 0);
  const clientes = new Set(emAberto.map((f) => f.cliente.trim().toLowerCase())).size;
  const mesAtual = new Date().toISOString().slice(0, 7); // AAAA-MM
  const recebidoMes = (fiados ?? [])
    .filter((f) => f.pago && f.data.startsWith(mesAtual))
    .reduce((soma, f) => soma + f.valor, 0);

  return (
    <ScrollView
      style={{ backgroundColor: cores.bg }}
      contentContainerStyle={[styles.conteudo, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 34 }]}
    >
      <View style={styles.marca}>
        <View style={styles.logo}>
          <Ionicons name="book-outline" size={26} color={cores.onPrimary} />
        </View>
        <View>
          <Text style={styles.nomeApp}>Caderninho</Text>
          <Text style={styles.slogan}>Seu fiado organizado</Text>
        </View>
      </View>

      <View style={{ gap: 6 }}>
        <Text style={styles.ola}>Olá, Seu João!</Text>
        <Text style={styles.slogan}>Veja como está o fiado da sua loja hoje.</Text>
      </View>

      <View style={styles.cardTotal}>
        <Text style={styles.totalRotulo}>Total a receber</Text>
        {fiados === null && !erro ? (
          <ActivityIndicator color={cores.onPrimary} style={{ alignSelf: 'flex-start', marginVertical: 8 }} />
        ) : (
          <Text style={styles.totalValor}>{formatarMoeda(totalReceber)}</Text>
        )}
        <Text style={styles.totalRotulo}>
          {emAberto.length} {emAberto.length === 1 ? 'anotação em aberto' : 'anotações em aberto'}
        </Text>
      </View>

      <View style={styles.indicadores}>
        <View style={styles.indicador}>
          <Text style={styles.indicadorRotulo}>Clientes devendo</Text>
          <Text style={styles.indicadorValor}>{clientes}</Text>
        </View>
        <View style={styles.indicador}>
          <Text style={styles.indicadorRotulo}>Recebido no mês</Text>
          <Text style={[styles.indicadorValor, { color: cores.success, fontSize: 20 }]}>
            {formatarMoeda(recebidoMes)}
          </Text>
        </View>
      </View>

      {erro ? (
        <Text style={styles.erro}>Não foi possível carregar os dados. Verifique sua conexão.</Text>
      ) : (
        <View style={styles.dica}>
          <Text style={styles.dicaTitulo}>Dica</Text>
          <Text style={styles.dicaTexto}>Toque em uma anotação para editar ou marcar como paga.</Text>
        </View>
      )}

      <View style={styles.acoes}>
        <Botao rotulo="+  Nova anotação" onPress={() => router.push('/anotacoes/nova')} />
        <Botao rotulo="Ver anotações" tipo="secundario" onPress={() => router.push('/anotacoes')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: { flexGrow: 1, paddingHorizontal: 24, gap: 20 },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: cores.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nomeApp: { fontFamily: fontes.extrabold, fontSize: 22, color: cores.text },
  slogan: { fontFamily: fontes.regular, fontSize: 14, color: cores.muted },
  ola: { fontFamily: fontes.bold, fontSize: 24, color: cores.text },
  cardTotal: { backgroundColor: cores.primary, borderRadius: 20, padding: 24, gap: 8 },
  totalRotulo: { fontFamily: fontes.medium, fontSize: 14, color: cores.onPrimaryMuted },
  totalValor: { fontFamily: fontes.extrabold, fontSize: 34, color: cores.onPrimary },
  indicadores: { flexDirection: 'row', gap: 12 },
  indicador: {
    flex: 1,
    backgroundColor: cores.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.border,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 8,
  },
  indicadorRotulo: { fontFamily: fontes.regular, fontSize: 13, color: cores.muted },
  indicadorValor: { fontFamily: fontes.extrabold, fontSize: 22, color: cores.text },
  dica: { backgroundColor: cores.warnBg, borderRadius: 16, paddingHorizontal: 20, paddingVertical: 16, gap: 6 },
  dicaTitulo: { fontFamily: fontes.bold, fontSize: 14, color: cores.warn },
  dicaTexto: { fontFamily: fontes.regular, fontSize: 13, color: cores.text },
  erro: { fontFamily: fontes.medium, fontSize: 14, color: cores.danger },
  acoes: { marginTop: 'auto', gap: 12 },
});
