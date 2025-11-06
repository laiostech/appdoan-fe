import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function MilitaryLayout() {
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
      }}
    >
      <Stack.Screen
        name="index"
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
        name="[id]"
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

