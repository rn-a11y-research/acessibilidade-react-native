import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import ButtonScreen from './src/screens/Button';
import ImageScreen from './src/screens/Image';
import InputScreen from './src/screens/Input';
import SwitchScreen from './src/screens/Switch';
import TextScreen from './src/screens/Text';
import TextRead from './src/screens/Text/Read';
import TextLabel from './src/screens/Text/Label';
import TextRole from './src/screens/Text/Role';
import TextHint from './src/screens/Text/Hint';
import TextGroup from './src/screens/Text/Group';
import TextHiddenAndroid from './src/screens/Text/HiddenAndroid';
import TextLiveRegion from './src/screens/Text/LiveRegion';
import ImageDefault from './src/screens/Image/Default';
import ImageLabel from './src/screens/Image/Label';
import ImageAlt from './src/screens/Image/Alt';
import InputLabel from './src/screens/Input/Label';
import InputPlaceholder from './src/screens/Input/Placeholder';
import InputValue from './src/screens/Input/Value';
import InputPassword from './src/screens/Input/Password';
import InputReadOnly from './src/screens/Input/ReadOnly';
import InputDisabled from './src/screens/Input/Disabled';
import InputHint from './src/screens/Input/Hint';
import ButtonLabel from './src/screens/Button/Label';
import ButtonDisabled from './src/screens/Button/Disabled';
import ButtonHint from './src/screens/Button/Hint';
import ButtonBusy from './src/screens/Button/Busy';
import ButtonSelected from './src/screens/Button/Selected';
import ButtonExpanded from './src/screens/Button/Expanded';
import ButtonToggle from './src/screens/Button/Toggle';
import ButtonLabelledBy from './src/screens/Button/LabelledBy';
import SwitchAnnounce from './src/screens/Switch/Announce';
import SwitchToggle from './src/screens/Switch/Toggle';
import SwitchDisabled from './src/screens/Switch/Disabled';
import SwitchHint from './src/screens/Switch/Hint';
import type { RootStackParamList } from './src/navigation/types';
import { palette, theme } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar barStyle="dark-content" backgroundColor={palette.white} />
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: palette.white },
              headerTintColor: palette.black,
              headerTitleStyle: { fontWeight: '600' },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: palette.white },
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="Text" component={TextScreen} />
            <Stack.Screen name="Image" component={ImageScreen} />
            <Stack.Screen name="Input" component={InputScreen} />
            <Stack.Screen name="Button" component={ButtonScreen} />
            <Stack.Screen name="Switch" component={SwitchScreen} />

            <Stack.Screen
              name="TextRead"
              component={TextRead}
              options={{ title: '1. Leitura' }}
            />
            <Stack.Screen
              name="TextLabel"
              component={TextLabel}
              options={{ title: '2. Rótulo' }}
            />
            <Stack.Screen
              name="TextRole"
              component={TextRole}
              options={{ title: '3. Role' }}
            />
            <Stack.Screen
              name="TextHint"
              component={TextHint}
              options={{ title: '4. Hint' }}
            />
            <Stack.Screen
              name="TextGroup"
              component={TextGroup}
              options={{ title: '5. Agrupamento' }}
            />
            <Stack.Screen
              name="TextHiddenAndroid"
              component={TextHiddenAndroid}
              options={{ title: '6. Ignorado' }}
            />
            <Stack.Screen
              name="TextLiveRegion"
              component={TextLiveRegion}
              options={{ title: '7. Live Region' }}
            />

            <Stack.Screen
              name="ImageDefault"
              component={ImageDefault}
              options={{ title: '1. Default' }}
            />
            <Stack.Screen
              name="ImageLabel"
              component={ImageLabel}
              options={{ title: '2. Label' }}
            />
            <Stack.Screen
              name="ImageAlt"
              component={ImageAlt}
              options={{ title: '3. alt' }}
            />
            <Stack.Screen
              name="InputLabel"
              component={InputLabel}
              options={{ title: '1. Label' }}
            />
            <Stack.Screen
              name="InputPlaceholder"
              component={InputPlaceholder}
              options={{ title: '2. Placeholder' }}
            />
            <Stack.Screen
              name="InputValue"
              component={InputValue}
              options={{ title: '3. Valor' }}
            />
            <Stack.Screen
              name="InputPassword"
              component={InputPassword}
              options={{ title: '4. Senha' }}
            />
            <Stack.Screen
              name="InputReadOnly"
              component={InputReadOnly}
              options={{ title: '5. Somente leitura' }}
            />
            <Stack.Screen
              name="InputDisabled"
              component={InputDisabled}
              options={{ title: '6. Desabilitado' }}
            />
            <Stack.Screen
              name="InputHint"
              component={InputHint}
              options={{ title: '7. Hint' }}
            />
            <Stack.Screen
              name="ButtonLabel"
              component={ButtonLabel}
              options={{ title: '1. Label + Role' }}
            />
            <Stack.Screen
              name="ButtonDisabled"
              component={ButtonDisabled}
              options={{ title: '2. Desabilitado' }}
            />
            <Stack.Screen
              name="ButtonHint"
              component={ButtonHint}
              options={{ title: '3. Hint' }}
            />
            <Stack.Screen
              name="ButtonBusy"
              component={ButtonBusy}
              options={{ title: '4. Ocupado' }}
            />
            <Stack.Screen
              name="ButtonSelected"
              component={ButtonSelected}
              options={{ title: '5. Selecionado' }}
            />
            <Stack.Screen
              name="ButtonExpanded"
              component={ButtonExpanded}
              options={{ title: '6. Expandido' }}
            />
            <Stack.Screen
              name="ButtonToggle"
              component={ButtonToggle}
              options={{ title: '7. Toggle' }}
            />
            <Stack.Screen
              name="ButtonLabelledBy"
              component={ButtonLabelledBy}
              options={{ title: '8. LabelledBy' }}
            />
            <Stack.Screen
              name="SwitchAnnounce"
              component={SwitchAnnounce}
              options={{ title: '1. Foco e anúncio do campo ' }}
            />
            <Stack.Screen
              name="SwitchToggle"
              component={SwitchToggle}
              options={{ title: '2. Funcionalidade' }}
            />
            <Stack.Screen
              name="SwitchDisabled"
              component={SwitchDisabled}
              options={{ title: '3. Desabilitado' }}
            />
            <Stack.Screen
              name="SwitchHint"
              component={SwitchHint}
              options={{ title: '4. Hint' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

export default App;
