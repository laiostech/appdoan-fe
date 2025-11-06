import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';

export default function ManagementLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        fullScreenGestureEnabled: true,
        animationEnabled: true,
        gestureResponseDistance: {
          horizontal: Platform.OS === 'ios' ? 50 : 25,
        },
        animationTypeForReplace: 'push',
      }}
    >
      <Stack.Screen
        name="tu_tuong"
        options={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          fullScreenGestureEnabled: true,
          animationEnabled: true,
          gestureResponseDistance: {
            horizontal: Platform.OS === 'ios' ? 50 : 25,
          },
        }}
      />
      <Stack.Screen
        name="tieu_bieu"
        options={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          fullScreenGestureEnabled: true,
          animationEnabled: true,
          gestureResponseDistance: {
            horizontal: Platform.OS === 'ios' ? 50 : 25,
          },
        }}
      />
      <Stack.Screen
        name="tu_tuong/[id]"
        options={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          fullScreenGestureEnabled: true,
          animationEnabled: true,
          gestureResponseDistance: {
            horizontal: Platform.OS === 'ios' ? 50 : 25,
          },
        }}
      />
    </Stack>
  );
}