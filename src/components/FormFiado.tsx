import { ReactNode, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NovoFiado } from '../lib/fiados';
import { hojeIso, lerMoeda, mascararMoeda, moedaParaCampo } from '../lib/formato';
import { cores, fontes } from '../theme';
import { Botao } from './Botao';
import { Campo } from './Campo';
import { CampoData } from './CampoData';

type Props = {
  inicial?: NovoFiado;
  mostrarPago?: boolean;
  rotuloSalvar: string;
  subtitulo?: string;
  onSalvar: (dados: NovoFiado) => Promise<void>;
  onCancelar: () => void;
  acoesExtras?: ReactNode; // ex.: botão "Excluir" na edição
};

type Erros = Partial<Record<'cliente' | 'descricao' | 'valor' | 'geral', string>>;

export function FormFiado({ inicial, mostrarPago, rotuloSalvar, subtitulo, onSalvar, onCancelar, acoesExtras }: Props) {
  const insets = useSafeAreaInsets();
  const [cliente, setCliente] = useState(inicial?.cliente ?? '');
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '');
  const [valor, setValor] = useState(inicial ? moedaParaCampo(inicial.valor) : '');
  const [data, setData] = useState(inicial?.data ?? hojeIso());
  const [pago, setPago] = useState(inicial?.pago ?? false);
  const [erros, setErros] = useState<Erros>({});
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    const novosErros: Erros = {};
    const valorNum = lerMoeda(valor);
    if (!cliente.trim()) novosErros.cliente = 'Informe o nome do cliente.';
    if (!descricao.trim()) novosErros.descricao = 'Informe o que o cliente levou.';
    if (!(valorNum > 0)) novosErros.valor = 'Informe um valor maior que zero.';
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    setSalvando(true);
    try {
      await onSalvar({ cliente: cliente.trim(), descricao: descricao.trim(), valor: valorNum, data, pago });
    } catch (e) {
      setErros({ geral: 'Não foi possível salvar. Verifique sua conexão e tente novamente.' });
      console.error(e);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.conteudo, { paddingBottom: insets.bottom + 34 }]}
      keyboardShouldPersistTaps="handled"
    >
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
      <Campo rotulo="Cliente *" placeholder="Ex.: Maria Souza" value={cliente} onChangeText={setCliente} erro={erros.cliente} autoCapitalize="words" />
      <Campo rotulo="O que levou *" placeholder="Ex.: Pão, leite e café" value={descricao} onChangeText={setDescricao} erro={erros.descricao} />
      <Campo rotulo="Valor *" prefixo="R$" placeholder="0,00" value={valor} onChangeText={(t) => setValor(mascararMoeda(t))} erro={erros.valor} keyboardType="number-pad" maxLength={12} />
      <CampoData rotulo="Data" valor={data} onChange={setData} />

      {mostrarPago ? (
        <View style={styles.pago}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.pagoTitulo}>Já foi pago?</Text>
            <Text style={styles.pagoTexto}>Marque quando o cliente quitar</Text>
          </View>
          <Switch
            value={pago}
            onValueChange={setPago}
            trackColor={{ false: cores.border, true: cores.success }}
            thumbColor={cores.surface}
            accessibilityLabel="Marcar como pago"
          />
        </View>
      ) : (
        <Text style={styles.obrigatorio}>* Campos obrigatórios</Text>
      )}

      {erros.geral ? <Text style={styles.erroGeral}>{erros.geral}</Text> : null}

      <View style={styles.acoes}>
        <Botao rotulo={rotuloSalvar} onPress={salvar} carregando={salvando} />
        {acoesExtras}
        <Botao rotulo="Cancelar" tipo="texto" onPress={onCancelar} desabilitado={salvando} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: { flexGrow: 1, padding: 24, gap: 18 },
  subtitulo: { fontFamily: fontes.regular, fontSize: 14, color: cores.muted },
  obrigatorio: { fontFamily: fontes.regular, fontSize: 12, color: cores.muted },
  pago: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: cores.surface,
    borderWidth: 1.5,
    borderColor: cores.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pagoTitulo: { fontFamily: fontes.semibold, fontSize: 16, color: cores.text },
  pagoTexto: { fontFamily: fontes.regular, fontSize: 12, color: cores.muted },
  erroGeral: { fontFamily: fontes.medium, fontSize: 14, color: cores.danger, textAlign: 'center' },
  acoes: { marginTop: 'auto', gap: 12, paddingTop: 12 },
});
