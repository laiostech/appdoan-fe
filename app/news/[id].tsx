import { View, Text, Image, ScrollView, SafeAreaView, Pressable, ActivityIndicator, ImageBackground, Platform } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect, useState } from "react";
import { API_CONFIG, apiRequest } from "../../config/api";

interface NewsContentBlock {
  type: 'text' | 'image';
  value?: string;
  url?: string;
  caption?: string;
}

interface NewsPost {
  id: string;
  title: string;
  content: string; // This is a JSON string, will parse it
  create_at: string;
  category: string;
}


export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [newsPost, setNewsPost] = useState<NewsPost | null>(null);
  const [contentBlocks, setContentBlocks] = useState<NewsContentBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        const data: NewsPost = await apiRequest(API_CONFIG.ENDPOINTS.NEWS_BY_ID(id as string));

        setNewsPost(data);

        // Xử lý an toàn khi parse JSON content
        try {
          const parsed = JSON.parse(data.content) as NewsContentBlock[];
          setContentBlocks(parsed);
        } catch (parseError) {
          console.warn("Content không phải JSON, xử lý như text thông thường:", parseError);
          // Nếu không parse được JSON, tạo một block text đơn giản
          setContentBlocks([{
            type: 'text',
            value: data.content
          }]);
        }
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  if (!newsPost) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-lg text-red-500">Không tìm thấy bài viết</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="rounded-b-lg overflow-hidden">
        <ImageBackground 
          source={require("../../assets/images/header.jpg")}
          className="w-full"
          resizeMode="cover"
        >
          <SafeAreaView style={{paddingTop: Platform.OS === 'android' ? 35 : 0}} className="pb-4 px-4">
            <View className="flex-row items-center">
              <Pressable onPress={() => router.back()} className="p-2 mb-2">
                <FontAwesome name="arrow-left" size={20} color="white" />
              </Pressable>
            </View>
          </SafeAreaView>
        </ImageBackground>
      </View>

      <SafeAreaView className="flex-1 bg-white">
        <ScrollView className="flex-1 bg-white p-4">
          <Text className="text-2xl font-bold my-3">{newsPost.title}</Text>
          <Text className="text-sm text-gray-500">📅 {new Date(newsPost.create_at).toLocaleDateString()}</Text>

          {contentBlocks.map((block, index) => {
            if (block.type === 'text' && block.value?.trim()) {
              return (
                <Text
                  key={index}
                  className="mt-3 text-base text-justify text-gray-700"
                >
                  {block.value}
                </Text>
              );
            } else if (block.type === 'image' && block.url) {
              return (
                <View key={index} className="mt-5">
                  <Image source={{ uri: block.url }} className="w-full h-56 rounded-lg" />
                  {block.caption ? (
                    <Text className="text-sm text-gray-500 text-center my-2 italic">{block.caption}</Text>
                  ) : null}
                </View>
              );
            }
            return null;
          })}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
