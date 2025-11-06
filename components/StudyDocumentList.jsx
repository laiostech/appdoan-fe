import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, Linking, Platform } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { API_CONFIG } from '../config/api';

const STUDY_DOCUMENTS = [
  {
    id: '1',
    title: 'Kết luận số 01-KL/TW ngày 18/5/2021 của Bộ Chính trị về tiếp tục thực hiện Chỉ thị số 05-CT/TW ngày 15/5/2016 của Bộ Chính trị khóa XII "Về đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh"',
    pdfUrl: `${API_CONFIG.BASE_URL}/documents/kltw01.pdf`
  },
  {
    id: '2',
    title: 'Kết luận số 178-KL/TW ngày 17/7/2025 của Bộ Chính trị, Ban Bí thư về tiếp tục triển khai các nhiệm vụ bảo đảm tổ chức bộ máy của đơn vị hành chính 2 cấp hoạt động thông suốt, hiệu quả',
    pdfUrl: `${API_CONFIG.BASE_URL}/documents/kltw178.pdf`
  },
  {
    id: '3',
    title: 'Kế hoạch số 02-KH/BCĐTW ngày 19/6/2025 của Ban Chỉ đạo Trung ương về phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số về thúc đẩy chuyển đổi số liên thông, đồng bộ, nhanh, hiệu quả đáp ứng yêu cầu sắp xếp tổ chức bộ máy của hệ thống chính trị',
    pdfUrl: `${API_CONFIG.BASE_URL}/documents/02`
  }
];

const DocumentItem = ({ title, pdfUrl }) => {
  const handleDownload = async () => {
    try {
      const supported = await Linking.canOpenURL(pdfUrl);
      if (supported) {
        await Linking.openURL(pdfUrl);
      } else {
        Alert.alert('Lỗi', 'Không thể mở liên kết tài liệu này.');
      }
    } catch (error) {
      console.error('Error handling document:', error);
      Alert.alert('Lỗi', 'Không thể mở tài liệu. Vui lòng thử lại.');
    }
  };

  return (
    <TouchableOpacity 
      onPress={handleDownload}
      className="bg-white p-4 rounded-lg mb-3 shadow-sm"
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center flex-1">
          <AntDesign name="pdffile1" size={24} color="#FF4444" />
          <Text className="text-lg text-gray-800 ml-3 flex-1">{title}</Text>
        </View>
        <AntDesign name="download" size={24} color="#666666" />
      </View>
    </TouchableOpacity>
  );
};

const StudyDocumentList = () => {
  return (
    <FlatList
      data={STUDY_DOCUMENTS}
      renderItem={({ item }) => (
        <DocumentItem
          title={item.title}
          pdfUrl={item.pdfUrl}
        />
      )}
      keyExtractor={item => item.id}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default StudyDocumentList; 