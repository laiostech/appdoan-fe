import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, ImageBackground, Platform } from "react-native";
import { useRouter } from 'expo-router';

export default function ManagementScreen() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-gray-100">
      <View className="rounded-lg overflow-hidden">
        <ImageBackground 
          source={require("../../assets/images/header.jpg")}
          className="w-full"
          resizeMode="cover"
        >
          <SafeAreaView style={{paddingTop: Platform.OS === 'android' ? 35 : 0}}>
            <Text className="text-2xl text-white font-bold text-center my-3">Quản lý</Text>
          </SafeAreaView>
        </ImageBackground>
      </View>
      
      <ScrollView className="flex-1 p-6">
        <View className="space-y-4">
          {/* Danh sách Đoàn viên */}
          <TouchableOpacity 
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4"
            onPress={() => router.push('/military')}
          >
            <View className="flex-row items-center">
              <View className="bg-blue-100 p-3 rounded-full mr-4">
                <Text className="text-blue-600 text-lg">👥</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">Danh sách Đoàn viên</Text>
                <Text className="text-gray-500">Quản lý thông tin Đoàn viên</Text>
              </View>
              <Text className="text-gray-400 text-xl">→</Text>
            </View>
          </TouchableOpacity>

          {/* Phân loại tư tưởng */}
          <TouchableOpacity
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4"
            onPress={() => router.push("/management/tu_tuong")}
          >
            <View className="flex-row items-center">
              <View className="bg-green-100 p-3 rounded-full mr-4">
                <Text className="text-green-600 text-lg">📊</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">Phân loại tư tưởng</Text>
                <Text className="text-gray-500">Đánh giá và phân loại tư tưởng</Text>
              </View>
              <Text className="text-gray-400 text-xl">→</Text>
            </View>
          </TouchableOpacity>

          {/* Đoàn viên tiêu biểu */}
          <TouchableOpacity className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4" onPress={() => router.push('/management/tieu_bieu')}>
            <View className="flex-row items-center">
              <View className="bg-yellow-100 p-3 rounded-full mr-4">
                <Text className="text-yellow-600 text-lg">⭐</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">Đoàn viên tiêu biểu</Text>
                <Text className="text-gray-500">Danh sách Đoàn viên xuất sắc</Text>
              </View>
              <Text className="text-gray-400 text-xl">→</Text>
            </View>
          </TouchableOpacity>

          {/* Tổng hợp kiến nghị */}
          <TouchableOpacity className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
            <View className="flex-row items-center">
              <View className="bg-purple-100 p-3 rounded-full mr-4">
                <Text className="text-purple-600 text-lg">📝</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-800">Tổng hợp kiến nghị Đoàn viên</Text>
                <Text className="text-gray-500">Xem và quản lý kiến nghị</Text>
              </View>
              <Text className="text-gray-400 text-xl">→</Text>
            </View>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
} 