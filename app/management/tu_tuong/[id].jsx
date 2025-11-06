import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { API_CONFIG, apiRequest } from "../../../config/api";
import ScreenHeader, { useHeaderHeight } from "../../../components/ScreenHeader";

export default function TuTuongDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [monthData, setMonthData] = useState(null);
  const [danhSachQuanNhan, setDanhSachQuanNhan] = useState([]);
  const [ketQuaPhanLoai, setKetQuaPhanLoai] = useState([]);
  const [loading, setLoading] = useState(true);
  const headerHeight = useHeaderHeight();


  useEffect(() => {
    if (id) {
      fetchMonthDetail();
    }
  }, [id]);

  const fetchMonthDetail = async () => {
    try {
      setLoading(true);
      
      // Fetch thông tin tháng
      const monthResponse = await apiRequest(API_CONFIG.ENDPOINTS.NEWS_TU_TUONG_MONTH_BY_ID(id));
      setMonthData(monthResponse);
      
      // Fetch danh sách quân nhân
      const quanNhanResponse = await apiRequest(API_CONFIG.ENDPOINTS.NEWS_TU_TUONG_DANH_SACH_QUAN_NHAN(id));
      setDanhSachQuanNhan(quanNhanResponse);
      
      // Fetch kết quả phân loại
      const phanLoaiResponse = await apiRequest(API_CONFIG.ENDPOINTS.NEWS_TU_TUONG_KET_QUA_PHAN_LOAI(id));
      setKetQuaPhanLoai(phanLoaiResponse);
      
    } catch (error) {
      console.error('Error fetching month detail:', error);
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
      <ScreenHeader title={monthData?.name || "Chi tiết tư tưởng"} />
      
      <ScrollView className="flex-1 p-4" style={{ paddingTop: headerHeight + 16 }}>
        {/* Bảng 1: Kết quả phân loại tư tưởng */}
        <View className="mb-6">
          <Text className="text-xl font-bold mb-4 text-gray-800">
            Kết quả phân loại tư tưởng {monthData?.name}
          </Text>
          
          {ketQuaPhanLoai.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Header của bảng */}
                <View className="bg-gray-100 flex-row" style={{ minWidth: 900 }}>
                  <Text className="w-32 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Đối tượng</Text>
                  <Text className="w-40 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Dự phân loại/Tổng số</Text>
                  <Text className="w-20 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Tốt</Text>
                  <Text className="w-20 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Khá</Text>
                  <Text className="w-20 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">TB</Text>
                  <Text className="w-20 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Yếu</Text>
                  <Text className="w-24 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Gương tốt</Text>
                  <Text className="w-28 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Khen thưởng</Text>
                  <Text className="w-24 p-3 font-semibold text-gray-700 text-center">Kỷ luật</Text>
                </View>
                
                {/* Dữ liệu bảng */}
                {ketQuaPhanLoai.map((item, index) => (
                  <View key={item.id} className={`flex-row ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`} style={{ minWidth: 900 }}>
                    <Text className="w-32 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.doi_tuong}</Text>
                    <Text className="w-40 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.du_phan_loai_tong_so}</Text>
                    <Text className="w-20 p-3 text-green-600 text-center border-r border-gray-200 text-xs font-semibold">{item.tot}</Text>
                    <Text className="w-20 p-3 text-blue-600 text-center border-r border-gray-200 text-xs font-semibold">{item.kha}</Text>
                    <Text className="w-20 p-3 text-yellow-600 text-center border-r border-gray-200 text-xs font-semibold">{item.trung_binh}</Text>
                    <Text className="w-20 p-3 text-red-600 text-center border-r border-gray-200 text-xs font-semibold">{item.yeu}</Text>
                    <Text className="w-24 p-3 text-purple-600 text-center border-r border-gray-200 text-xs font-semibold">{item.guong_tot_viec_tot}</Text>
                    <Text className="w-28 p-3 text-green-700 text-center border-r border-gray-200 text-xs font-semibold">{item.khen_thuong}</Text>
                    <Text className="w-24 p-3 text-red-700 text-center text-xs font-semibold">{item.ky_luat}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text className="text-gray-500 text-center py-8">Chưa có dữ liệu kết quả phân loại</Text>
          )}
        </View>

        {/* Bảng 2: Danh sách quân nhân phân loại tư tưởng loại Khá */}
        <View className="mb-6">
          <Text className="text-xl font-bold mb-4 text-gray-800">
            Danh sách quân nhân phân loại tư tưởng loại Khá
          </Text>
          
          {danhSachQuanNhan.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Header của bảng */}
                <View className="bg-gray-100 flex-row" style={{ minWidth: 600 }}>
                  <Text className="w-40 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Họ và tên</Text>
                  <Text className="w-32 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">CB</Text>
                  <Text className="w-40 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">CV</Text>
                  <Text className="w-40 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">ĐV</Text>
                  <Text className="w-48 p-3 font-semibold text-gray-700 text-center border-r border-gray-300">Lý do</Text>
                  <Text className="w-48 p-3 font-semibold text-gray-700 text-center">Ghi chú</Text>
                </View>
                
                {/* Dữ liệu bảng */}
                {danhSachQuanNhan.map((item, index) => (
                  <View key={item.id} className={`flex-row ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`} style={{ minWidth: 600 }}>
                    <Text className="w-40 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.ho_va_ten}</Text>
                    <Text className="w-32 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.cb || '-'}</Text>
                    <Text className="w-40 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.cv || '-'}</Text>
                    <Text className="w-40 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.dv || '-'}</Text>
                    <Text className="w-48 p-3 text-gray-800 text-center border-r border-gray-200 text-xs">{item.ly_do || '-'}</Text>
                    <Text className="w-48 p-3 text-gray-800 text-center text-xs">{item.ghi_chu || '-'}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          ) : (
            <Text className="text-gray-500 text-center py-8">Chưa có dữ liệu danh sách quân nhân</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
} 