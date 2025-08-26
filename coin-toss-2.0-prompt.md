# 📱 Prompt – Coin Toss 2.0 (React Native + Expo)

Quero que você crie um projeto em **React Native com Expo** chamado `CoinToss2`.  

## 🎯 Objetivo do App
Um jogo mobile simples de **cara ou coroa** (Coin Toss 2.0), mas com possibilidade de evoluir com skins, personalização e monetização.  
O app deve ser multiplataforma (Android/iOS).  

---

## 📂 Estrutura do Projeto
Usar **Expo** (para facilitar build e deploy).  

Estrutura organizada por pastas:

```
/src
  /screens
    HomeScreen.tsx
    SettingsScreen.tsx
    SkinsScreen.tsx
  /components
    Coin.tsx
    Button.tsx
  /services
    adsService.ts
    iapService.ts
    storage.ts
  /assets
    /images (moedas básicas)
    /sounds (opcional, moeda caindo)
```

- Usar **TypeScript**.  
- Usar `AsyncStorage` para salvar preferências do usuário (moeda escolhida, premium ativo).  

---

## 🚀 MVP (Versão Inicial)

### 1. HomeScreen
- Mostrar imagem de moeda.  
- Botão "Jogar" (`<TouchableOpacity>`).  
- Ao clicar: animar a moeda (simulação de giro) e mostrar resultado "Cara" ou "Coroa" (random 0/1).  
- Mostrar resultado em texto logo abaixo da moeda.  

### 2. Coin Component
- Recebe props para frente/verso da moeda (imagem).  
- Faz a troca entre as imagens com uma animação de rotação (`Animated` ou `react-native-reanimated`).  

### 3. SettingsScreen
- Opção para escolher skin da moeda (lista de imagens).  
- Opção futura: upload de imagem personalizada.  

### 4. SkinsScreen
- Lista de moedas disponíveis (algumas bloqueadas, só liberadas no premium).  

---

## 💰 Incrementos (apenas preparar hooks)
### Ads (Google AdMob)  
- Criar `adsService.ts` com funções stub (`showInterstitialAd`, `showBannerAd`).  
- Integrar de forma que a cada X jogadas, chame `showInterstitialAd()`.  

### In-App Purchase (Premium)  
- Criar `iapService.ts` com funções stub (`isPremium`, `buyPremium`).  
- Se premium ativo → remove ads e libera skins exclusivas.  

---

## 📐 Regras de Negócio
- Random da moeda:  
  ```ts
  Math.random() < 0.5 ? "Cara" : "Coroa"
  ```
- Premium: boolean armazenado no `AsyncStorage`.  
- Ads: só aparecem se não for premium.  
- Skins: array com moedas → `{ id, name, imageFront, imageBack, isPremiumOnly }`.  

---

## 🎨 Estilo/UI
- Layout simples e minimalista (centralizado).  
- Fundo branco ou gradiente suave.  
- Fonte clara e legível.  
- Botões arredondados e destacados.  

---

## ✅ Entregáveis esperados
1. **App funcional (MVP)**: HomeScreen com coin toss animado.  
2. Estrutura já preparada para Ads, IAP e Skins.  
3. Código limpo, comentado e modular.  
4. Explicação de como rodar o projeto:
   ```bash
   npm install
   npx expo start
   ```
