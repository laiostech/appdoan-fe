import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator, Alert, TouchableOpacity, Image, Linking } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { apiRequest, API_CONFIG } from '../../config/api';
import ScreenHeader, { useHeaderHeight } from '../../components/ScreenHeader';

const SoldierDetailScreen = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [soldier, setSoldier] = useState(null);
  const [loading, setLoading] = useState(true);
  const headerHeight = useHeaderHeight();

  useEffect(() => {
    if (id) {
      loadSoldierDetail();
    }
  }, [id]);

  const loadSoldierDetail = async () => {
    try {
      setLoading(true);
      const response = await apiRequest(API_CONFIG.ENDPOINTS.SOLDIER_BY_ID(id));
      setSoldier(response);
    } catch (error) {
      console.error('Error loading soldier detail:', error);
      Alert.alert('Lỗi', 'Không thể tải thông tin chiến sỹ.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Chưa có thông tin';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const InfoRow = ({ label, value, isImportant = false }) => (
    <View className="flex-row py-3 border-b border-gray-100">
      <Text className={`w-1/3 font-medium ${isImportant ? 'text-black-600' : 'text-gray-600'}`}>
        {label}:
      </Text>
      <Text className={`flex-1 ${isImportant ? 'font-semibold text-gray-900' : 'text-gray-800'}`}>
        {value || 'Chưa có thông tin'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-2 text-gray-600">Đang tải thông tin...</Text>
      </View>
    );
  }

  if (!soldier) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <Text className="text-gray-600">Không tìm thấy thông tin chiến sỹ</Text>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="mt-4 bg-red-500 px-4 py-2 rounded-lg"
        >
          <Text className="text-white font-medium">Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader title="Thông tin chiến sỹ" />

      <ScrollView className="flex-1" style={{ paddingTop: headerHeight + 16 }}>
        {/* Header Card - Avatar + Tổng quát */}
        <View className="bg-white mx-4 mt-4 p-6 rounded-2xl shadow-lg flex-row items-center">
          {/* Avatar */}
          <Image
            source={require('../../assets/images/avt.jpg')}
            style={{ width: 100, height: 100, borderRadius: 16, marginRight: 20, borderWidth: 2, borderColor: '#e5e7eb' }}
            resizeMode="cover"
          />
          {/* Thông tin tổng quát */}
          <View className="flex-1 justify-center">
            <Text className="text-2xl font-bold text-gray-900 mb-1">{soldier.full_name}</Text>
            <Text className="text-gray-700 text-lg mb-1">{soldier.rank} - {soldier.position}</Text>
            <Text className="text-red-600 font-semibold text-lg">{soldier.company_name}</Text>
          </View>
        </View>

        {/* Basic Information - bỏ các dòng đã có ở trên */}
        <View className="bg-white mx-4 mt-4 p-5 rounded-2xl shadow-md">
          <Text className="text-lg font-bold text-black-500 mb-4 tracking-wide">
            Thông tin cơ bản
          </Text>
          <View className="space-y-3">
            {/* <InfoRow label="Họ và tên" value={soldier.full_name} isImportant /> */}
            <InfoRow label="Ngày sinh" value={formatDate(soldier.birth_date)} isImportant />
            {/* <InfoRow label="CB" value={soldier.rank} isImportant /> */}
            {/* <InfoRow label="CV" value={soldier.position} isImportant /> */}
            <InfoRow label="ĐV" value={soldier.place_work} isImportant />
            <TouchableOpacity onPress={() => soldier.phone_number && Linking.openURL(`tel:${soldier.phone_number}`)} activeOpacity={0.7}>
              <InfoRow label="Số điện thoại" value={soldier.phone_number} isImportant />
            </TouchableOpacity>
          </View>
        </View>

        {/* Political Information */}
        <View className="bg-white mx-4 mt-4 p-5 rounded-2xl shadow-md">
          <Text className="text-lg font-bold text-black-500 mb-4 tracking-wide">
            Thông tin Đoàn - Đảng
          </Text>
          <View className="space-y-3">
            <InfoRow label={<Text className="whitespace-nowrap">Ngày vào Đoàn/Đảng</Text>} value={formatDate(soldier.join_union_party_date)} />
          </View>
        </View>

        {/* Personal Information */}
        <View className="bg-white mx-4 mt-4 p-5 rounded-2xl shadow-md">
          <Text className="text-lg font-bold text-black-600 mb-4 tracking-wide">
            Thông tin cá nhân
          </Text>
          <View className="space-y-3">
            <InfoRow label="Dân tộc" value={soldier.ethnicity} />
            <InfoRow label="Văn hóa" value={soldier.education} />
            <InfoRow label="Tôn giáo" value={soldier.religion} />
            <InfoRow label="Quê quán" value={soldier.hometown} />
          </View>
        </View>

        {/* Family Information */}
        <View className="bg-white mx-4 mt-4 mb-4 p-5 rounded-2xl shadow-md">
          <Text className="text-lg font-bold text-black-600 mb-4 tracking-wide">
            Thông tin gia đình
          </Text>
          <View className="space-y-3">
            <InfoRow label="Họ tên bố" value={soldier.father_name} />
            <InfoRow label="Họ tên mẹ" value={soldier.mother_name} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SoldierDetailScreen; 