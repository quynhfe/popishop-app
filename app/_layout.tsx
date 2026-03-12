import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';
import { initDatabase } from '../services/database';
import '../global.css';
import { ToastProvider } from '~/contexts/ToastContext';
import { WishlistProvider } from '~/contexts/WishlistContext';

// Fix: const phải khai báo trước khi sử dụng (const không được hoisting)
const useIsomorphicLayoutEffect =
  Platform.OS === 'web' && typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

// Polyfill window.location for native platforms to prevent crashes in Expo Router Sitemap
if (Platform.OS !== 'web') {
  if (typeof window !== 'undefined') {
    if (!window.location) {
      // @ts-ignore
      window.location = { origin: '' };
    } else if (!window.location.origin) {
      // @ts-ignore
      window.location.origin = '';
    }
  }
}

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  const hasMounted = React.useRef(false);

  const [fontsLoaded] = useFonts({});

  useEffect(() => {
    // Initialize SQLite database on app start
    initDatabase();

    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useIsomorphicLayoutEffect(() => {
    if (hasMounted.current) {
      return;
    }

    if (Platform.OS === 'web') {
      document.documentElement.classList.add('bg-background');
    }
    hasMounted.current = true;
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ToastProvider>
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <GestureHandlerRootView style={{ flex: 1 }}>
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="(onboarding)" />
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen name="admin" />
                </Stack>
              </GestureHandlerRootView>
              <StatusBar style="auto" />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
