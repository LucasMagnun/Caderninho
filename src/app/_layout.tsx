import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { cores } from '../theme';

export default function RootLayout() {
  const [fontesCarregadas] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  if (!fontesCarregadas) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {/* No navegador do PC, limita a largura para parecer um celular */}
      <View style={{ flex: 1, backgroundColor: '#E9E6DF' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: cores.bg }}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: cores.bg } }} />
        </View>
      </View>
    </SafeAreaProvider>
  );
}
