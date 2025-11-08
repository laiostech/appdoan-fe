import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { apiRequest, API_CONFIG } from '../../config/api';
import ScreenHeader, { useHeaderHeight } from '../../components/ScreenHeader';

const MilitaryManagementScreen = () => {
  const router = useRouter();
  const [soldiers, setSoldiers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const headerHeight = useHeaderHeight();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load statistics and companies first
      const [statsResponse, companiesResponse] = await Promise.all([
        apiRequest(API_CONFIG.ENDPOINTS.SOLDIERS_STATISTICS),
        apiRequest(API_CONFIG.ENDPOINTS.COMPANIES)
      ]);

      setStatistics(statsResponse);
      setCompanies(companiesResponse);
      
      // Select first company by default if available and load its soldiers
      if (companiesResponse.length > 0) {
        const firstCompany = companiesResponse[0];
        setSelectedCompany(firstCompany);
        await loadSoldiersByCompany(firstCompany);
      } else {
        setSoldiers([]); // No companies means no soldiers
        setLoading(false);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Lỗi', 'Không thể tải dữ liệu. Vui lòng thử lại.');
      setLoading(false);
    }
  };

  const loadSoldiersByCompany = async (company) => {
    try {
      setLoading(true);
      setSelectedCompany(company);
      
      const response = await apiRequest(API_CONFIG.ENDPOINTS.COMPANY_SOLDIERS(company.id));
      if (Array.isArray(response)) {
        setSoldiers(response);
      } else {
        setSoldiers([]);
        console.warn('Invalid response format for soldiers:', response);
      }
    } catch (error) {
      console.error('Error loading company soldiers:', error);
      Alert.alert('Lỗi', 'Không thể tải danh sách chiến sỹ.');
      setSoldiers([]); // Reset soldiers list on error
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const renderSoldierItem = ({ item }) => (
    <TouchableOpacity
      className="bg-white p-4 rounded-lg mb-3 shadow-sm border border-gray-100"
      onPress={() => router.push(`/military/${item.id}`)}
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800 mb-1">
            {item.full_name}
          </Text>
          <Text className="text-gray-600">
            Ngày sinh: {formatDate(item.birth_date)}
          </Text>
          <Text className="text-gray-500 text-sm mt-1">
            {item.rank}/{item.position} • {item.company_name}
          </Text>
        </View>
        <Text className="text-gray-400 text-xl">→</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCompanyButton = ({ item }) => (
    <TouchableOpacity
      className={`px-4 py-2 rounded-lg mr-2 ${
        selectedCompany?.id === item.id 
          ? 'bg-red-500' 
          : 'bg-gray-200'
      }`}
      onPress={() => loadSoldiersByCompany(item)}
    >
      <Text className={`font-medium ${
        selectedCompany?.id === item.id 
          ? 'text-white' 
          : 'text-gray-700'
      }`}>
        {item.name} ({item.soldiers_count})
      </Text>
    </TouchableOpacity>
  );

  if (loading && !soldiers.length) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-100">
        <ActivityIndicator size="large" color="#ef4444" />
        <Text className="mt-2 text-gray-600">Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <ScreenHeader 
        title="Quản lý Đại đội" 
        onBackPress={() => router.push('/management')}
      />

      {/* Statistics */}
      {statistics && (
        <View className="bg-white mx-4 p-4 rounded-lg shadow-sm" style={{ marginTop: headerHeight + 16 }}>
          <Text className="text-lg font-semibold text-gray-800 mb-3 text-center">
            Thống kê tổng quan
          </Text>
          <View className="flex-row justify-around">
            <View className="items-center flex-1">
              <Text className="text-3xl font-bold text-red-500 mb-1">
                {statistics.total_companies}
              </Text>
              <Text className="text-gray-600 text-sm">Đại đội</Text>
            </View>
            <View className="w-px bg-gray-300 mx-2" />
            <View className="items-center flex-1">
              <Text className="text-3xl font-bold text-blue-500 mb-1">
                {statistics.total_soldiers}
              </Text>
              <Text className="text-gray-600 text-sm">Chiến sỹ</Text>
            </View>
          </View>
        </View>
      )}

      {/* Company Selection */}
      <View className="mt-4">
        <Text className="text-lg font-semibold text-gray-800 mx-4 mb-2">
          Chọn Đại đội
        </Text>
        <FlatList
          data={companies}
          renderItem={renderCompanyButton}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          bounces={true}
          scrollEventThrottle={16}
        />
      </View>

      {/* Soldiers List */}
      <View className="flex-1 mt-4">
        <Text className="text-lg font-semibold text-gray-800 mx-4 mb-2">
          Danh sách chiến sỹ {selectedCompany ? `- ${selectedCompany.name}` : ''}
        </Text>
        
        {loading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#ef4444" />
          </View>
        ) : (
          <FlatList
            data={soldiers}
            renderItem={renderSoldierItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
            bounces={true}
            scrollEventThrottle={16}
          />
        )}
      </View>
    </View>
  );
};

export default MilitaryManagementScreen; 