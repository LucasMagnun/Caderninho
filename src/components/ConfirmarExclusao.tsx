import { Ionicons } from '@expo/vector-icons';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { cores, fontes } from '../theme';
import { Botao } from './Botao';

type Props = {
  visivel: boolean;
  detalhe: string;
  excluindo: boolean;
  onCancelar: () => void;
  onConfirmar: () => void;
};

// Modal próprio (o Alert nativo não funciona na versão web)
export function ConfirmarExclusao({ visivel, detalhe, excluindo, onCancelar, onConfirmar }: Props) {
  return (
    <Modal transparent visible={visivel} animationType="fade" onRequestClose={onCancelar}>
      <View style={styles.fundo}>
        <View style={styles.dialogo}>
          <View style={styles.icone}>
            <Ionicons name="trash-outline" size={26} color={cores.danger} />
          </View>
          <Text style={styles.titulo}>Excluir esta anotação?</Text>
          <Text style={styles.texto}>{detalhe}</Text>
          <Text style={styles.texto}>Essa ação não pode ser desfeita.</Text>
          <View style={styles.acoes}>
            <Botao rotulo="Cancelar" tipo="secundario" onPress={onCancelar} desabilitado={excluindo} estilo={{ flex: 1 }} />
            <Botao rotulo="Excluir" tipo="perigoSolido" onPress={onConfirmar} carregando={excluindo} estilo={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  dialogo: {
    backgroundColor: cores.surface,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
    gap: 10,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  icone: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: cores.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: { fontFamily: fontes.bold, fontSize: 20, color: cores.text, textAlign: 'center' },
  texto: { fontFamily: fontes.regular, fontSize: 14, color: cores.muted, textAlign: 'center' },
  acoes: { flexDirection: 'row', gap: 12, marginTop: 8, alignSelf: 'stretch' },
});
