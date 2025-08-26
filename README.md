# CoinToss2

Jogo mobile de cara ou coroa desenvolvido em React Native com Expo (SDK 53), multiplataforma (Android/iOS), com skins, animações, modo escuro e estrutura preparada para Ads e compras premium.

## Funcionalidades
- Simulação de cara ou coroa com animação e som
- Escolha e pré-visualização de skins
- Modo escuro automático
- Transições animadas entre telas
- Mensagens de erro amigáveis
- Estrutura modular para expansão (Ads, IAP)

## Estrutura de Pastas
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
    /images
    /sounds
```

## Como rodar
```powershell
npm install
npx expo install
npx expo start
```

## Requisitos
- Node.js >= 18
- Expo Go (SDK 53)

## Observações
- Adicione imagens das moedas em `/src/assets/images`
- Adicione o som `coin_flip.mp3` em `/src/assets/sounds`
- Para skins premium, ajuste a lógica conforme necessário

## Licença
MIT
