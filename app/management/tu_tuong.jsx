import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { useRouter } from "expo-router";
import { API_CONFIG, apiRequest } from "../../config/api";
import ScreenHeader, { useHeaderHeight } from "../../components/ScreenHeader";

export default function TuTuongScreen() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const headerHeight = useHeaderHeight();

  useEffect(() => {
    fetchNewsMonths();
  }, []);

  const fetchNewsMonths = async () => {
    try {
      setLoading(true);
      const response = await apiRequest(API_CONFIG.ENDPOINTS.NEWS_TU_TUONG_MONTHS);
      setData(response);
    } catch (error) {
      console.error('Error fetching news months:', error);
      Alert.alert('Lỗi', 'Không thể tải dữ liệu từ server');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#327AB7" />
        <Text>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <ScreenHeader 
        title="Phân loại tư tưởng" 
        onBackPress={() => router.push('/management')}
      />
      <View className="flex-1 p-4" style={{ paddingTop: headerHeight + 16 }}>
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3"
              onPress={() => {
                router.push(`/management/tu_tuong/${item.id}`);
              }}
            >
              <Text className="text-lg font-semibold text-gray-800">{item.name}</Text>
            </TouchableOpacity>
          )}
          bounces={true}
          scrollEventThrottle={16}
        />
      </View>
    </View>
  );
}
