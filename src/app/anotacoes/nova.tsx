import { router } from 'expo-router';
import { View } from 'react-native';
import { FormFiado } from '../../components/FormFiado';
import { Header } from '../../components/Header';
import { criarFiado } from '../../lib/fiados';
import { cores } from '../../theme';

// CREATE — tela de cadastro
export default function NovaAnotacao() {
  return (
    <View style={{ flex: 1, backgroundColor: cores.bg }}>
      <Header titulo="Nova anotação" />
      <FormFiado
        subtitulo="Anote o que o cliente levou."
        rotuloSalvar="Salvar anotação"
        onSalvar={async (dados) => {
          await criarFiado(dados);
          router.replace('/anotacoes');
        }}
        onCancelar={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </View>
  );
}
