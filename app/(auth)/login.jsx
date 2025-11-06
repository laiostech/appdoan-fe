import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, SafeAreaView, Platform, ImageBackground } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { API_CONFIG, apiRequest } from "../../config/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen() {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSignIn = async () => {
    try {
      const data = await apiRequest(API_CONFIG.ENDPOINTS.LOGIN, {
        method: "POST",
        body: JSON.stringify({
          username: email,
          password: password,
        }),
      });
      
      // Lưu user vào AsyncStorage nếu backend trả về user
      if (data && (data.user || data.full_name)) {
        await AsyncStorage.setItem('user', JSON.stringify(data.user || data));
      }
      
      console.log("Login successful:", data);
      router.replace("../(tabs)/news");
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Đăng nhập thất bại: " + (error.message || "Vui lòng kiểm tra lại."));
    }
  };

  return (
    <ImageBackground 
      source={require("../../assets/images/bg.png")} 
      className="flex-1"
      resizeMode="cover"
    >
      
      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{flexGrow: 1}} showsVerticalScrollIndicator={false}>
          <View className="flex-1 items-center justify-center px-6 py-8">

            {/* Login Form */}
            <View className="w-full max-w-sm rounded-3xl p-6 mt-44"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    ...Platform.select({
                      ios: {
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 10 },
                        shadowOpacity: 0.25,
                        shadowRadius: 20,
                      },
                      android: {
                        elevation: 20,
                      },
                      web: {
                        boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.25)',
                      },
                    }),
                  }}>
              
              <Text className="text-xl font-bold text-gray-800 text-center mb-5">Đăng nhập</Text>
              
              {/* Email Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Email hoặc số điện thoại</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Nhập email hoặc số điện thoại"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: email ? '#27AE60' : '#E5E5E5',
                    }}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View className="mb-4">
                <Text className="text-gray-700 font-semibold mb-1">Mật khẩu</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Nhập mật khẩu"
                    placeholderTextColor="#999"
                    secureTextEntry={!showPassword}
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 pr-12 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: password ? '#27AE60' : '#E5E5E5',
                    }}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity 
                    className="absolute right-4 top-4"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text className="text-gray-500 text-lg opacity-30">{showPassword ? 'Ẩn' : 'Hiện'}</Text>
                  </TouchableOpacity>
                </View>
                
                {/* Remember & Forgot */}
                <View className="flex-row justify-between items-center mt-3">
                  <TouchableOpacity 
                    className="flex-row items-center"
                    onPress={() => setRememberMe(!rememberMe)}
                  >
                    <View 
                      className="w-5 h-5 border-2 border-gray-300 rounded mr-2 items-center justify-center"
                      style={{
                        backgroundColor: rememberMe ? '#27AE60' : 'transparent',
                        borderColor: rememberMe ? '#27AE60' : '#D1D5DB'
                      }}
                    >
                      {rememberMe && <Text className="text-white text-xs">✓</Text>}
                    </View>
                    <Text className="text-gray-600">Nhớ mật khẩu</Text>
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Text className="text-blue-500 font-semibold">Quên mật khẩu?</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                onPress={handleSignIn}
                className="w-full rounded-2xl p-4 mb-4"
                style={{
                  backgroundColor: '#327AB7',
                  ...Platform.select({
                    ios: {
                      shadowColor: '#327AB7',
                      shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: 0.4,
                      shadowRadius: 12,
                    },
                    android: {
                      elevation: 8,
                    },
                    web: {
                      boxShadow: '0px 6px 12px rgba(50, 122, 183, 0.4)',
                    },
                  }),
                }}
              >
                <Text className="text-white text-xl font-bold text-center">ĐĂNG NHẬP</Text>
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center my-4">
                <View className="flex-1 h-px bg-gray-300"></View>
                <Text className="mx-4 text-gray-500">hoặc</Text>
                <View className="flex-1 h-px bg-gray-300"></View>
              </View>

              {/* Social Login Buttons */}
              <View className="mb-4">
                {/* Google */}
                <TouchableOpacity
                  className="w-full bg-white border-2 border-gray-200 p-4 rounded-2xl flex-row items-center justify-center"
                  style={{
                    ...Platform.select({
                      ios: {
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                      },
                      android: {
                        elevation: 3,
                      },
                      web: {
                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                      },
                    }),
                  }}
                >
                  <Text className="text-lg mr-3">🌐</Text>
                  <Text className="text-gray-700 font-semibold">Đăng nhập với Google</Text>
                </TouchableOpacity>
              </View>

              {/* Sign Up Link */}
              <View className="items-center">
                <TouchableOpacity onPress={() => router.push("signup")}>
                  <Text className="text-gray-600">
                    Bạn chưa có tài khoản? {' '}
                    <Text className="text-green-600 font-bold">Đăng ký ngay</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Footer */}
            <View className="mt-6 items-center">
              <Text className="text-white text-sm opacity-80">
                Bằng việc đăng nhập, bạn đồng ý với
              </Text>
              <TouchableOpacity>
                <Text className="text-white font-bold underline">Điều khoản sử dụng</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
