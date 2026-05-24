export const COMPONENT_ROUTES = [
  'Text',
  'Image',
  'Input',
  'Button',
  'Switch',
] as const;

export type ComponentRoute = (typeof COMPONENT_ROUTES)[number];

export const TEXT_TESTS = [
  { route: 'TextRead', label: '1. Leitura do conteúdo textual' },
  { route: 'TextLabel', label: '2. Anúncio de rótulo personalizado' },
  { route: 'TextRole', label: '3. Anúncio do papel/role' },
  { route: 'TextHint', label: '4. Leitura de hint' },
  { route: 'TextGroup', label: '5. Agrupamento de texto aninhado' },
  { route: 'TextHiddenAndroid', label: '6. Ignorado pelo leitor' },
  { route: 'TextLiveRegion', label: '7. Mudança dinâmica de texto' },
] as const;

export type TextTestRoute = (typeof TEXT_TESTS)[number]['route'];

export const IMAGE_TESTS = [
  { route: 'ImageDefault', label: '1. Imagem decorativa por padrão' },
  { route: 'ImageLabel', label: '2. Leitura via accessibilityLabel' },
  { route: 'ImageAlt', label: '3. Leitura via prop alt' },
] as const;

export type ImageTestRoute = (typeof IMAGE_TESTS)[number]['route'];

export const INPUT_TESTS = [
  { route: 'InputLabel', label: '1. Foco e anúncio do campo' },
  { route: 'InputPlaceholder', label: '2. Placeholder como label' },
  { route: 'InputValue', label: '3. Anúncio de valor digitado' },
  { route: 'InputPassword', label: '4. Campo de senha' },
  { route: 'InputReadOnly', label: '5. Campo somente leitura' },
  { route: 'InputDisabled', label: '6. Estado desabilitado' },
  { route: 'InputHint', label: '7. Leitura de hint' },
] as const;

export type InputTestRoute = (typeof INPUT_TESTS)[number]['route'];

export const BUTTON_TESTS = [
  { route: 'ButtonLabel', label: '1. Anúncio do rótulo e role' },
  { route: 'ButtonDisabled', label: '2. Estado desabilitado' },
  { route: 'ButtonHint', label: '3. Leitura de hint de ação' },
  { route: 'ButtonBusy', label: '4. Estado "ocupado"' },
  { route: 'ButtonSelected', label: '5. Estado "selecionado"' },
  { route: 'ButtonExpanded', label: '6. Estado "expandido/recolhido"' },
  { route: 'ButtonToggle', label: '7. Botão toggle (on/off)' },
  { route: 'ButtonLabelledBy', label: '8. Label externo' },
] as const;

export type ButtonTestRoute = (typeof BUTTON_TESTS)[number]['route'];

export const SWITCH_TESTS = [
  {
    route: 'SwitchAnnounce',
    label: '1. Foco e anúncio do campo ',
  },
  { route: 'SwitchToggle', label: '2. Funcionalidade e anúncio de mudança' },
  { route: 'SwitchDisabled', label: '3. Estado desabilitado' },
  { route: 'SwitchHint', label: '4. Leitura de hint' },
] as const;

export type SwitchTestRoute = (typeof SWITCH_TESTS)[number]['route'];

export type RootStackParamList = {
  Home: undefined;
} & {
  [K in ComponentRoute]: undefined;
} & {
  [K in TextTestRoute]: undefined;
} & {
  [K in ImageTestRoute]: undefined;
} & {
  [K in InputTestRoute]: undefined;
} & {
  [K in ButtonTestRoute]: undefined;
} & {
  [K in SwitchTestRoute]: undefined;
};
