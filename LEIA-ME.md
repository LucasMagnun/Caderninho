# Caderninho — como instalar o código

1. Feche o `npx expo start` se estiver rodando.
2. Apague a pasta `src` do seu projeto e copie a pasta `src` deste zip no lugar.
3. Copie `vercel.json` e `.env.example` para a raiz do projeto.
4. Renomeie `.env.example` para `.env` e preencha com a URL e a chave anon do Supabase.
5. Instale as dependências:
   npx expo install @supabase/supabase-js react-native-url-polyfill @expo-google-fonts/inter @expo/vector-icons
6. No app.json: "web": { "output": "single" } e "userInterfaceStyle": "light".
7. Rode: npx expo start   (QR no Expo Go / tecla "w" para web)
