import { useState, useRef } from "react";
import { View, TextInput, Button, Text, ScrollView, Image, TouchableOpacity, SafeAreaView, Pressable, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, ImageBackground, Platform, Modal, FlatList } from "react-native";
import * as ImagePicker from "expo-image-picker";

import { useRoute } from "@react-navigation/native";
import { useEffect } from "react";
import { API_CONFIG, apiRequest, uploadImage } from "../../config/api";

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
        // Show loading state (optional)
        // setUploading(true);
        
        // Upload image to server and get URL
        const serverImageUrl = await uploadImage(uri);
        
        const newBlocks = [...contentBlocks];
        newBlocks.splice(cursorIndex + 1, 0, {
          type: "image",
          uri: serverImageUrl, // Use server URL instead of local URI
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
      }
    }
  };

  const submitPost = async () => {
    try {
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
      // Clear form after successful post
      setTitle('');
      setSummary('');
      setSelectedCategory('');
      setContentBlocks([{ type: "text", content: "" }]);
    } catch (error) {
      console.error(error);
      alert("Lỗi khi đăng bài: " + (error.message || "Vui lòng thử lại."));
    }
  };
  

  return (
    <View className="flex-1 bg-gray-100">
      <View className="rounded-lg overflow-hidden">
        <ImageBackground 
          source={require("../../assets/images/header.jpg")}
          className="w-full"
          resizeMode="cover"
        >
          <SafeAreaView style={{paddingTop: Platform.OS === 'android' ? 35 : 0}}>
            <Text className="text-2xl text-white font-bold text-center my-3">Đăng bài</Text>
          </SafeAreaView>
        </ImageBackground>
      </View>

      {/* Wrap everything in KeyboardAvoidingView */}
      <KeyboardAvoidingView
        behavior="padding" // This is for iOS. For Android, you can set it to 'height'
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback >
          <ScrollView className="flex-1 p-4 bg-white" keyboardShouldPersistTaps="handled"> 
            {/* Title Input */}
            <Text className="text-lg font-bold mb-2">Tiêu đề</Text>
            <TextInput
              className="border border-gray-400 rounded-lg px-2 pb-2 text-lg"
              placeholder="Nhập tiêu đề..."
              placeholderTextColor="gray"
              value={title}
              onChangeText={setTitle}
            />

            {/* Summary Input */}
            <Text className="text-lg font-bold mb-2 mt-4">Tóm tắt nội dung</Text>
            <TextInput
              className="border border-gray-400 rounded-lg px-2 pb-2 text-base h-20"
              placeholder="Nhập tóm tắt ngắn gọn về nội dung bài viết..."
              placeholderTextColor="gray"
              value={summary}
              onChangeText={setSummary}
              multiline={true}
              numberOfLines={3}
              textAlignVertical="top"
            />            
            {/* Category Dropdown */}
            <Text className="text-lg font-bold mb-2 mt-4">Chọn danh mục</Text>
            
            {/* Custom Dropdown */}
            <TouchableOpacity
              onPress={() => setShowCategoryModal(true)}
              style={{
                borderWidth: 1,
                borderColor: 'gray',
                borderRadius: 8,
                backgroundColor: 'white',
                padding: 15,
                marginBottom: 8,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Text style={{
                fontSize: 16,
                color: selectedCategory ? 'black' : '#999'
              }}>
                {getCategoryLabel(selectedCategory) || "Chọn danh mục..."}
              </Text>
              <Text style={{ fontSize: 16, color: 'gray' }}>▼</Text>
            </TouchableOpacity>

            {/* Modal Dropdown */}
            <Modal
              visible={showCategoryModal}
              transparent={true}
              onRequestClose={() => setShowCategoryModal(false)}
            >
              <TouchableOpacity 
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
                onPress={() => setShowCategoryModal(false)}
              >
                <View style={{
                  backgroundColor: 'white',
                  borderRadius: 8,
                  width: '80%',
                  overflow: 'hidden'
                }}>
                  <FlatList
                    data={[
                      { label: "Trang chủ", value: "trang-chu" },
                      { label: "Tiêu điểm", value: "tieu-diem" },
                      { label: "Gương sáng", value: "guong-sang" },
                      { label: "Học tập", value: "hoc-tap" },
                      { label: "Công nghệ", value: "cong-nghe" }
                    ]}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item, index, separators }) => (
                      <TouchableOpacity
                        onPress={() => {
                          setSelectedCategory(item.value);
                          setShowCategoryModal(false);
                        }}
                        style={{
                          padding: 15,
                          borderBottomWidth: index === 4 ? 0 : 1,
                          borderBottomColor: '#f0f0f0',
                          backgroundColor: 'white'
                        }}
                      >
                        <Text style={{ fontSize: 16 }}>{item.label}</Text>
                      </TouchableOpacity>
                    )}
                    scrollEnabled={false}
                  />
                </View>
              </TouchableOpacity>
            </Modal>
            
            <Text className="text-lg font-bold mb-2 mt-2">Nội dung</Text>
            {/* Post Content */}
            <View className="border border-gray-500 rounded-lg">
              {contentBlocks.map((block, index) => (
                <View key={index}>
                  {block.type === "text" ? (
                    <TextInput
                      className=" p-2 my-2 text-lg"
                      multiline
                      scrollEnabled={false}
                      placeholder={
                        index === contentBlocks.length - 1 ? "Nhập nội dung..." : ""
                      }
                      placeholderTextColor="gray"
                      value={block.content}
                      onChangeText={(text) => {
                        const newBlocks = [...contentBlocks];
                        newBlocks[index].content = text;
                        setContentBlocks(newBlocks);
                      }}
                      onFocus={() => setCursorIndex(index)}
                    />
                  ) : (
                    <View className="my-3 relative ">
                      {block.width && block.height && (
                        <Image
                          source={{ uri: block.uri }}
                          style={{
                            width: "100%",
                            aspectRatio: block.width / block.height,
                            borderRadius: 8,
                          }}
                          resizeMode="cover"
                          className=" p-2"
                        />
                      )}
                      {/* Delete Button */}
                      <Pressable
                        onPress={() => {
                          const newBlocks = [...contentBlocks];
                          newBlocks.splice(index, 1);

                          if (newBlocks[index]?.type === "text") {
                            newBlocks.splice(index, 1);
                          }
                          setContentBlocks(newBlocks);
                        }}
                        className="absolute top-2 right-2 bg-black bg-opacity-50 p-1 rounded-full"
                      >
                        <Text className="text-white text-xs">X</Text>
                      </Pressable>

                      <TextInput
                        className="p-2 mt-1 text-sm italic"
                        placeholder="Add a caption"
                        placeholderTextColor="gray"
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

            {/* Button to Pick Image */}
            <View className="flex-row gap-2 mt-3">
              <Pressable
                onPress={pickImage}
                className="flex-1 bg-blue-500 p-3 rounded-md"
              >
                <Text className="text-white text-center">Thêm ảnh</Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  // Reset tất cả các trường
                  setTitle('');
                  setSummary('');
                  setSelectedCategory('');
                  setContentBlocks([{ type: "text", content: "" }]);
                  setCursorIndex(0);
                }}
                className="flex-1 bg-red-500 p-3 rounded-md"
              >
                <Text className="text-white text-center">Xóa tất cả</Text>
              </Pressable>
              
            </View>

            {/* Post Button */}
            <View className="mt-4">
              <Pressable
                onPress={submitPost}
                className="bg-green-500 p-4 rounded-lg"
              >
                <Text className="text-white text-center text-lg font-semibold">Đăng bài</Text>
              </Pressable>
            </View>

          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}
