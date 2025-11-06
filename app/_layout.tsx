import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="transparent" translucent={true} />
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack 
          screenOptions={{ 
            headerShown: false, 
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
            animationEnabled: true,
            gestureResponseDistance: {
              horizontal: Platform.OS === 'ios' ? 50 : 25,
            },
          }}
        >
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen 
            name="management" 
            options={{ 
              headerShown: false, 
              gestureEnabled: true,
              fullScreenGestureEnabled: true,
              animationEnabled: true,
              gestureResponseDistance: {
                horizontal: Platform.OS === 'ios' ? 50 : 25,
              },
            }} 
          />
          <Stack.Screen 
            name="military" 
            options={{ 
              headerShown: false, 
              gestureEnabled: true,
              fullScreenGestureEnabled: true,
              animationEnabled: true,
              gestureResponseDistance: {
                horizontal: Platform.OS === 'ios' ? 50 : 25,
              },
            }} 
          />
        </Stack>
      </ThemeProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
});
