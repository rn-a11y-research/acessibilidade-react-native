# Acessibilidade RN

Aplicativo React Native para avaliação empírica de propriedades de acessibilidade comparando duas implementações:

- **Componentes nativos** do React Native (`Text`, `Image`, `TextInput`, `Pressable`, `Switch`)
- **Componentes do React Native Paper**

Cada tela isola uma única propriedade de acessibilidade e renderiza as duas implementações lado a lado, com configuração idêntica, permitindo verificar o que é anunciado pelo leitor de tela (TalkBack/VoiceOver) em cada caso.

## Componentes avaliados

- **Text** — `accessibilityLabel`, `accessibilityRole`, `accessibilityHint`, agrupamento, `accessibilityElementsHidden` (Android), `accessibilityLiveRegion`, leitura ao focar
- **Image** — descrição padrão, `accessibilityLabel`, prop `alt`
- **Input (TextInput)** — `accessibilityLabel`, placeholder, valor, password, read-only, disabled, hint
- **Button (Pressable / Paper Button)** — label, `disabled`, hint, `busy`, `selected`, `expanded`, togglebutton + `checked`, `accessibilityLabelledBy`
- **Switch** — anúncio inicial, toggle, disabled, hint

## Stack

- React Native 0.85
- React Native Paper 5
- React Navigation 7 (native stack)
- TypeScript

## Como rodar

Pré-requisitos: ambiente React Native configurado conforme a [documentação oficial](https://reactnative.dev/docs/set-up-your-environment) (Node ≥ 22.11, JDK 17, Android SDK ou Xcode).

```sh
npm install

# Android
npm run android

# iOS (rodar `bundle exec pod install` em ios/ na primeira vez)
npm run ios
```

Para iniciar apenas o Metro:

```sh
npm start
```

## Estrutura

```
src/
├── navigation/      # tipos e rotas do stack navigator
├── screens/
│   ├── Button/      # uma tela por propriedade avaliada
│   ├── Image/
│   ├── Input/
│   ├── Switch/
│   ├── Text/
│   ├── _components/ # ScreenLayout / TestLayout compartilhados
│   └── HomeScreen.tsx
└── theme.ts
```

## Como avaliar uma tela

1. Ative o leitor de tela (TalkBack no Android ou VoiceOver no iOS).
2. Abra a tela do componente alvo a partir da home.
3. Navegue pelo elemento "Nativo" e depois pelo elemento "Paper".
4. Compare o que o leitor anuncia em cada caso — rótulo, papel, estado, dicas.
