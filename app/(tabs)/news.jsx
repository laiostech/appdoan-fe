import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, ImageBackground, Alert } from 'react-native';
import NewsHeader from '../../components/NewsHeader';
import TabHeader from '../../components/TabHeader';
import StudyDocumentList from '../../components/StudyDocumentList';
import { useRouter } from "expo-router";
import { API_CONFIG, apiRequest } from "../../config/api";

export default function NewsScreen() {
  const [selectedCategory, setSelectedCategory] = useState("trang-chu");
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchNews();
  }, [selectedCategory]);

  const fetchNews = async () => {
    if (selectedCategory === 'hoc-tap') {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await apiRequest(API_CONFIG.ENDPOINTS.NEWS);
      setNewsData(response);
    } catch (error) {
      console.error("Error fetching news:", error);
      Alert.alert("Lỗi", "Không thể tải tin tức. Vui lòng thử lại.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchNews();
  };

  const filteredNews = newsData.filter(
    (item) => selectedCategory === "trang-chu" || item.category === selectedCategory
  );

  const renderNewsItem = ({ item }) => (
    <Pressable
      className="bg-white rounded-xl shadow-sm mb-4 mx-4"
      onPress={() => router.push(`/news/${item.id}`)}
    >
      <ImageBackground
        source={{ uri: item.image }}
        className="h-48 rounded-t-xl overflow-hidden"
        resizeMode="cover"
      >
        <View className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
      </ImageBackground>
      <View className="p-4">
        <Text className="text-lg font-semibold text-gray-800 mb-2">
          {item.title}
        </Text>
        <Text className="text-gray-600 text-sm" numberOfLines={2}>
          {item.summary || item.content}
        </Text>
        <Text className="text-gray-400 text-xs mt-2">
          {new Date(item.created_at).toLocaleDateString()}
        </Text>
      </View>
    </Pressable>
  );

  const renderContent = () => {
    if (loading) {
      return (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      );
    }

    if (selectedCategory === 'hoc-tap') {
      return <StudyDocumentList />;
    }

    return (
      <FlatList
        data={filteredNews}
        renderItem={renderNewsItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 16 }}
        showsVerticalScrollIndicator={false}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />
    );
  };

  return (
    <View className="flex-1 bg-gray-50">
      <TabHeader title="Bảng tin">
        <View className="px-4">
          <NewsHeader
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </View>
      </TabHeader>
      {renderContent()}
    </View>
  );
}
