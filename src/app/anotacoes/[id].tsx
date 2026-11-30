import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Botao } from '../../components/Botao';
import { ConfirmarExclusao } from '../../components/ConfirmarExclusao';
import { FormFiado } from '../../components/FormFiado';
import { Header } from '../../components/Header';
import { atualizarFiado, buscarFiado, excluirFiado, Fiado } from '../../lib/fiados';
import { formatarMoeda } from '../../lib/formato';
import { cores, fontes } from '../../theme';

// UPDATE e DELETE — tela de edição
export default function EditarAnotacao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [fiado, setFiado] = useState<Fiado | null>(null);
  const [erro, setErro] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExclusao, setErroExclusao] = useState(false);

  useEffect(() => {
    if (!id) return;
    buscarFiado(id)
      .then(setFiado)
      .catch(() => setErro(true));
  }, [id]);

  function voltarParaLista() {
    if (router.canGoBack()) router.back();
    else router.replace('/anotacoes');
  }

  async function excluir() {
    if (!id) return;
    setExcluindo(true);
    try {
      await excluirFiado(id);
      setConfirmando(false);
      voltarParaLista();
    } catch {
      setErroExclusao(true);
      setConfirmando(false);
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: cores.bg }}>
      <Header titulo="Editar anotação" />

      {erro ? (
        <Text style={styles.mensagem}>Anotação não encontrada.</Text>
      ) : !fiado ? (
        <ActivityIndicator color={cores.primary} style={{ marginTop: 40 }} />
      ) : (
        <FormFiado
          inicial={fiado}
          mostrarPago
          rotuloSalvar="Salvar alterações"
          onSalvar={async (dados) => {
            await atualizarFiado(fiado.id, dados);
            voltarParaLista();
          }}
          onCancelar={voltarParaLista}
          acoesExtras={
            <>
              {erroExclusao ? (
                <Text style={styles.erro}>Não foi possível excluir. Tente novamente.</Text>
              ) : null}
              <Botao rotulo="Excluir anotação" tipo="perigo" onPress={() => setConfirmando(true)} />
            </>
          }
        />
      )}

      <ConfirmarExclusao
        visivel={confirmando}
        detalhe={fiado ? `${fiado.cliente} · ${formatarMoeda(fiado.valor)}` : ''}
        excluindo={excluindo}
        onCancelar={() => setConfirmando(false)}
        onConfirmar={excluir}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mensagem: { fontFamily: fontes.regular, fontSize: 14, color: cores.muted, textAlign: 'center', marginTop: 40 },
  erro: { fontFamily: fontes.medium, fontSize: 14, color: cores.danger, textAlign: 'center' },
});
