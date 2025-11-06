import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: 'blue',
      tabBarStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: 0,
        height: 60,
        elevation: 0,
        borderTopWidth: 0
      }
    }}>
      <Tabs.Screen
        name="news"
        options={{
          title: 'Bảng tin',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Đăng bài',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="plus" color={color} />,
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: 'CTV AI',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome5 size={28} name="brain" color={color} />,
        }}
      />
      <Tabs.Screen
        name="entertainment"
        options={{
          title: 'Giải trí',
          headerShown: false,
          tabBarIcon: ({ color }) => <MaterialIcons size={28} name="games" color={color} />,
        }}
      />
      <Tabs.Screen
        name="management"
        options={{
          title: 'Quản lý',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="users" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Cá nhân',
          headerShown: false,
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}