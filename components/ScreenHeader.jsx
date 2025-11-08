import React from 'react';
import { ImageBackground, Text, View, StatusBar, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

// Hook để lấy chiều cao header
export const useHeaderHeight = () => {
  const insets = useSafeAreaInsets();
  // insets.top (status bar) + py-3 (12px top + 12px bottom) + text height (khoảng 28px)
  return insets.top + 24 + 28;
};

const ScreenHeader = ({ title, showBackButton = true, onBackPress }) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <View 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1,
      }}
      pointerEvents="box-none"
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />
      <ImageBackground
        source={require('../assets/images/header.jpg')}
        className="w-full"
        style={{
          paddingTop: insets.top,
        }}
        pointerEvents="box-none"
      >
        <View className="bg-black/30 flex-row items-center justify-between px-4 py-3">
          {showBackButton ? (
            <TouchableOpacity
              onPress={handleBackPress}
              style={{
                padding: 8,
                borderRadius: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }}
              activeOpacity={0.7}
            >
              <MaterialIcons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 40 }} />
          )}
          <Text className="text-2xl text-white font-bold flex-1 text-center">
            {title}
          </Text>
          {showBackButton ? (
            <View style={{ width: 40 }} />
          ) : null}
        </View>
      </ImageBackground>
    </View>
  );
};

export default ScreenHeader; 