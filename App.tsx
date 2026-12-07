import { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { requireOptionalNativeModule } from 'expo-modules-core';
import { AppNavigator } from './src/navigation/AppNavigator';
import { theme, primaryColor } from './src/theme/theme';
import { AuthProvider } from './src/context/AuthContext';
import { InterestsProvider } from './src/context/InterestsContext';
import { LanguageProvider } from './src/context/LanguageContext';
import { FilterProvider } from './src/context/FilterContext';

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: primaryColor,
    background: theme.colors.background,
  },
};

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web') return;

    const nativeScreenCapture = requireOptionalNativeModule('ExpoScreenCapture');
    if (!nativeScreenCapture) return;

    const ScreenCapture = require('expo-screen-capture') as typeof import('expo-screen-capture');
    let isMounted = true;

    const enableProtection = async () => {
      try {
        const available = await ScreenCapture.isAvailableAsync();
        if (available && isMounted) {
          await ScreenCapture.preventScreenCaptureAsync('app-security');
          if (Platform.OS === 'ios') {
            await ScreenCapture.enableAppSwitcherProtectionAsync?.();
          }
        }
      } catch {
        // Ignore if native capability is unsupported on the device.
      }
    };

    enableProtection();

    return () => {
      isMounted = false;
      ScreenCapture.allowScreenCaptureAsync('app-security').catch(() => undefined);
      if (Platform.OS === 'ios') {
        ScreenCapture.disableAppSwitcherProtectionAsync?.().catch(() => undefined);
      }
    };
  }, []);

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <AuthProvider>
          <InterestsProvider>
            <FilterProvider>
              <PaperProvider
                theme={theme}
                settings={{
                  icon: props => <MaterialCommunityIcons {...props} />,
                }}
              >
                <NavigationContainer theme={navTheme}>
                  <AppNavigator />
                </NavigationContainer>
                <StatusBar style="light" />
              </PaperProvider>
            </FilterProvider>
          </InterestsProvider>
        </AuthProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
