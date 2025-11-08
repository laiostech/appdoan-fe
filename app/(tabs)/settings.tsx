import { useState, useRef } from "react";
import { View, TextInput, Text, ScrollView, Image, TouchableOpacity, Pressable, KeyboardAvoidingView, TouchableWithoutFeedback, Modal, FlatList, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { MaterialIcons } from '@expo/vector-icons';

import { useRoute } from "@react-navigation/native";
import { useEffect } from "react";
import { API_CONFIG, apiRequest, uploadImage } from "../../config/api";
import TabHeader from '../../components/TabHeader';

interface ContentBlock {
  type: "text" | "image";
  content?: string;
  uri?: string;
  caption?: string;
  width?: number;
  height?: number;
}

export default function AddPostScreen() {
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([
    { type: "text", content: "" },
  ]);
  const [cursorIndex, setCursorIndex] = useState(0);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const route = useRoute();
  const editData = route.params?.editData;

  // Helper function to get category label from value
  const getCategoryLabel = (value: string) => {
    const categoryMap: { [key: string]: string } = {
      "trang-chu": "Trang chủ",
      "tieu-diem": "Tiêu điểm",
      "guong-sang": "Gương sáng",
      "hoc-tap": "Học tập",
      "cong-nghe": "Công nghệ"
    };
    return categoryMap[value];
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const { uri, width, height } = result.assets[0];

      try {
        setIsUploading(true);
        
        const serverImageUrl = await uploadImage(uri);
        
        const newBlocks = [...contentBlocks];
        newBlocks.splice(cursorIndex + 1, 0, {
          type: "image",
          uri: serverImageUrl,
          width,
          height,
          caption: "",
        });
        newBlocks.splice(cursorIndex + 2, 0, { type: "text", content: "" });
        setContentBlocks(newBlocks);
        setCursorIndex(cursorIndex + 2);
        
      } catch (error) {
        console.error('Failed to upload image:', error);
        alert('Không thể upload ảnh. Vui lòng thử lại.');
      } finally {
        setIsUploading(false);
      }
    }
  };

  const submitPost = async () => {
    if (!title.trim()) {
      alert("Vui lòng nhập tiêu đề bài viết!");
      return;
    }
    if (!selectedCategory) {
      alert("Vui lòng chọn danh mục!");
      return;
    }

    try {
      setIsSubmitting(true);
      const formattedContent = contentBlocks.map((block) => {
        if (block.type === "text") {
          return { type: "text", value: block.content || "" };
        } 
        else if (block.type === "image") {
          return {
            type: "image",
            url: block.uri || "",
            caption: block.caption || "",
          };
        }
        return block; 
      });
  
      const payload = {
        title: title,
        summary: summary,
        category: selectedCategory || 'trang-chu',
        content: JSON.stringify(formattedContent),
      };
  
      const data = await apiRequest(API_CONFIG.ENDPOINTS.NEWS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(payload),
      });

      alert("Đăng bài thành công!");
      setTitle('');
      setSummary('');
      setSelectedCategory('');
      setContentBlocks([{ type: "text", content: "" }]);
    } catch (error) {
      console.error(error);
      alert("Lỗi khi đăng bài: " + (error.message || "Vui lòng thử lại."));
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <View className="flex-1 bg-gray-50">
      <TabHeader title="Đăng bài" />

      <KeyboardAvoidingView
        behavior="padding"
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback >
          <ScrollView 
            className="flex-1 px-4 pt-4" 
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          > 
            {/* Title Input */}
            <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
              <View className="flex-row items-center mb-2">
                <MaterialIcons name="title" size={20} color="#3b82f6" />
                <Text className="text-base font-semibold ml-2 text-gray-800">Tiêu đề bài viết</Text>
              </View>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-3 text-base bg-gray-50"
                placeholder="Nhập tiêu đề bài viết..."
                placeholderTextColor="#9ca3af"
                value={title}
                onChangeText={setTitle}
              />
            </View>

            {/* Summary Input */}
            <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
              <View className="flex-row items-center mb-2">
                <MaterialIcons name="description" size={20} color="#3b82f6" />
                <Text className="text-base font-semibold ml-2 text-gray-800">Tóm tắt nội dung</Text>
              </View>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-3 text-base bg-gray-50"
                style={{ minHeight: 80 }}
                placeholder="Nhập tóm tắt ngắn gọn về nội dung bài viết..."
                placeholderTextColor="#9ca3af"
                value={summary}
                onChangeText={setSummary}
                multiline={true}
                textAlignVertical="top"
              />
            </View>
            
            {/* Category Dropdown */}
            <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
              <View className="flex-row items-center mb-2">
                <MaterialIcons name="category" size={20} color="#3b82f6" />
                <Text className="text-base font-semibold ml-2 text-gray-800">Danh mục</Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowCategoryModal(true)}
                className="border border-gray-300 rounded-lg bg-gray-50 px-3 py-3 flex-row justify-between items-center"
              >
                <Text className={`text-base ${selectedCategory ? 'text-gray-800' : 'text-gray-400'}`}>
                  {getCategoryLabel(selectedCategory) || "Chọn danh mục..."}
                </Text>
                <MaterialIcons name="arrow-drop-down" size={24} color="#6b7280" />
              </TouchableOpacity>
            </View>

            {/* Modal Dropdown */}
            <Modal
              visible={showCategoryModal}
              transparent={true}
              animationType="fade"
              onRequestClose={() => setShowCategoryModal(false)}
            >
              <TouchableOpacity 
                className="flex-1 bg-black/50 justify-center items-center"
                activeOpacity={1}
                onPress={() => setShowCategoryModal(false)}
              >
                <View className="bg-white rounded-2xl w-4/5 overflow-hidden">
                  <View className="bg-blue-500 p-4">
                    <Text className="text-white text-lg font-semibold text-center">Chọn danh mục</Text>
                  </View>
                  <FlatList
                    data={[
                      { label: "Trang chủ", value: "trang-chu", icon: "home" },
                      { label: "Tiêu điểm", value: "tieu-diem", icon: "star" },
                      { label: "Gương sáng", value: "guong-sang", icon: "emoji-events" },
                      { label: "Học tập", value: "hoc-tap", icon: "school" },
                      { label: "Công nghệ", value: "cong-nghe", icon: "computer" }
                    ]}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item, index }) => (
                      <TouchableOpacity
                        onPress={() => {
                          setSelectedCategory(item.value);
                          setShowCategoryModal(false);
                        }}
                        className={`flex-row items-center p-4 ${index !== 4 ? 'border-b border-gray-100' : ''} ${selectedCategory === item.value ? 'bg-blue-50' : ''}`}
                      >
                        <MaterialIcons 
                          name={item.icon as any} 
                          size={24} 
                          color={selectedCategory === item.value ? "#3b82f6" : "#6b7280"} 
                        />
                        <Text className={`text-base ml-3 flex-1 ${selectedCategory === item.value ? 'text-blue-600 font-semibold' : 'text-gray-700'}`}>
                          {item.label}
                        </Text>
                        {selectedCategory === item.value && (
                          <MaterialIcons name="check-circle" size={24} color="#3b82f6" />
                        )}
                      </TouchableOpacity>
                    )}
                    scrollEnabled={false}
                  />
                </View>
              </TouchableOpacity>
            </Modal>
            
            {/* Post Content */}
            <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
              <View className="flex-row items-center mb-2">
                <MaterialIcons name="article" size={20} color="#3b82f6" />
                <Text className="text-base font-semibold ml-2 text-gray-800">Nội dung bài viết</Text>
              </View>
              <View className="border border-gray-300 rounded-lg bg-gray-50">
                {contentBlocks.map((block, index) => (
                  <View key={index}>
                    {block.type === "text" ? (
                      <TextInput
                        className="p-3 text-base"
                        multiline
                        scrollEnabled={false}
                        placeholder={
                          index === contentBlocks.length - 1 ? "Nhập nội dung..." : ""
                        }
                        placeholderTextColor="#9ca3af"
                        value={block.content}
                        onChangeText={(text) => {
                          const newBlocks = [...contentBlocks];
                          newBlocks[index].content = text;
                          setContentBlocks(newBlocks);
                        }}
                        onFocus={() => setCursorIndex(index)}
                      />
                    ) : (
                      <View className="my-3 relative">
                        {block.width && block.height && (
                          <Image
                            source={{ uri: block.uri }}
                            style={{
                              width: "100%",
                              aspectRatio: block.width / block.height,
                              borderRadius: 8,
                            }}
                            resizeMode="cover"
                          />
                        )}
                        <Pressable
                          onPress={() => {
                            const newBlocks = [...contentBlocks];
                            newBlocks.splice(index, 1);

                            if (newBlocks[index]?.type === "text") {
                              newBlocks.splice(index, 1);
                            }
                            setContentBlocks(newBlocks);
                          }}
                          className="absolute top-2 right-2 bg-red-500 p-2 rounded-full shadow-lg"
                        >
                          <MaterialIcons name="close" size={16} color="white" />
                        </Pressable>

                        <TextInput
                          className="px-3 py-2 mt-2 text-sm italic text-gray-600 bg-white rounded-lg"
                          placeholder="Thêm chú thích cho ảnh..."
                          placeholderTextColor="#9ca3af"
                          value={block.caption}
                          onChangeText={(caption) => {
                            const newBlocks = [...contentBlocks];
                            newBlocks[index].caption = caption;
                            setContentBlocks(newBlocks);
                          }}
                        />
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* Action Buttons */}
            <View className="flex-row gap-3 mb-3">
              <TouchableOpacity
                onPress={pickImage}
                disabled={isUploading}
                className={`flex-1 ${isUploading ? 'bg-blue-300' : 'bg-blue-500'} p-3.5 rounded-xl shadow-sm flex-row items-center justify-center`}
              >
                {isUploading ? (
                  <>
                    <ActivityIndicator size="small" color="white" />
                    <Text className="text-white text-base font-semibold ml-2">Đang tải...</Text>
                  </>
                ) : (
                  <>
                    <MaterialIcons name="add-photo-alternate" size={20} color="white" />
                    <Text className="text-white text-base font-semibold ml-2">Thêm ảnh</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setTitle('');
                  setSummary('');
                  setSelectedCategory('');
                  setContentBlocks([{ type: "text", content: "" }]);
                  setCursorIndex(0);
                }}
                className="flex-1 bg-gray-500 p-3.5 rounded-xl shadow-sm flex-row items-center justify-center"
              >
                <MaterialIcons name="refresh" size={20} color="white" />
                <Text className="text-white text-base font-semibold ml-2">Làm mới</Text>
              </TouchableOpacity>
            </View>

            {/* Post Button */}
            <TouchableOpacity
              onPress={submitPost}
              disabled={isSubmitting}
              className={`${isSubmitting ? 'bg-green-400' : 'bg-green-500'} p-4 rounded-xl shadow-md mb-3 flex-row items-center justify-center`}
            >
              {isSubmitting ? (
                <>
                  <ActivityIndicator size="small" color="white" />
                  <Text className="text-white text-center text-lg font-bold ml-2">Đang đăng...</Text>
                </>
              ) : (
                <>
                  <MaterialIcons name="send" size={22} color="white" />
                  <Text className="text-white text-center text-lg font-bold ml-2">Đăng bài</Text>
                </>
              )}
            </TouchableOpacity>
            
            {/* Extra space for better scrolling */}
            <View style={{ height: 20 }} />

          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}
