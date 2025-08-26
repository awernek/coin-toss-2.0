# Documentação Técnica – CoinToss2

## Visão Geral
CoinToss2 é um app de cara ou coroa, feito com React Native + Expo, focado em UX, personalização e expansibilidade (Ads, IAP, skins premium).

---

## Estrutura do Projeto
- **src/screens**: Telas principais do app
  - `HomeScreen.tsx`: Tela principal, animação da moeda, resultado, botão jogar
  - `SettingsScreen.tsx`: Escolha de skin, preview, mensagens amigáveis
  - `SkinsScreen.tsx`: Listagem de skins, bloqueio para premium, preview
- **src/components**: Componentes reutilizáveis
  - `Coin.tsx`: Renderiza e anima a moeda
  - `Button.tsx`: Botão customizado, destaque visual
- **src/services**: Serviços utilitários
  - `adsService.ts`: Stub para integração futura com AdMob
  - `iapService.ts`: Stub para compras premium
  - `storage.ts`: Persistência de preferências com AsyncStorage
- **src/assets**: Imagens e sons
  - `/images`: Moedas básicas e premium
  - `/sounds`: Som da moeda

---

## Principais Tecnologias
- **React Native**: UI mobile
- **Expo SDK 53**: Build, deploy, assets
- **TypeScript**: Tipagem estática
- **react-native-reanimated**: Animações
- **expo-av**: Sons
- **@react-navigation/native/stack**: Navegação e transições
- **AsyncStorage**: Persistência local

---

## Fluxo de Uso
1. Usuário acessa HomeScreen
2. Pressiona "Jogar" → animação + som + resultado
3. Pode navegar para Settings/Skins para trocar skin
4. Skins premium são bloqueadas (stub para IAP)
5. Preferências podem ser salvas futuramente

---

## Pontos de Expansão
- **Ads**: Integrar AdMob via `adsService.ts`
- **IAP**: Ativar compras premium via `iapService.ts`
- **Skins**: Adicionar mais moedas, upload personalizado
- **UX**: Melhorar animações, feedback, acessibilidade

---


## Observações Técnicas
- Modo escuro automático via `useColorScheme`
- Mensagens de erro amigáveis em todas as telas
- Estrutura modular para fácil manutenção
- Imagens e sons devem ser adicionados manualmente

---

## Exemplos de Código
### Animação da Moeda
```tsx
// HomeScreen.tsx
<Animated.View style={{
  transform: [{ rotateY: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }],
}}>
  <Coin side={side} images={coinImages} animating={animating} />
</Animated.View>
```

### Escolha de Skin
```tsx
// SettingsScreen.tsx
<FlatList
  data={skins}
  renderItem={({ item }) => (
    <TouchableOpacity onPress={() => handleSkinSelect(item.id, item.isPremiumOnly)}>
      <Image source={item.imageFront} />
      <Text>{item.name}</Text>
    </TouchableOpacity>
  )}
/>
```

### Persistência de Preferências
```ts
// storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
export async function setItem(key: string, value: string) {
  await AsyncStorage.setItem(key, value);
}
export async function getItem(key: string) {
  return await AsyncStorage.getItem(key);
}
```

---

## Diagrama Simplificado
```
App.tsx
│
├── HomeScreen.tsx
│     └── Coin.tsx
│     └── Button.tsx
│
├── SettingsScreen.tsx
│     └── FlatList (skins)
│
├── SkinsScreen.tsx
│     └── FlatList (skins)
│
├── services
│     └── adsService.ts
│     └── iapService.ts
│     └── storage.ts
```

---

## Build & Execução
```powershell
npm install
npx expo install
npx expo start
```

---

## Licença
MIT
