import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";

const categories = [
  { id: "1", title: "Trang chủ", value: "trang-chu" },
  { id: "2", title: "Tiêu điểm", value: "tieu-diem" },
  { id: "3", title: "Gương sáng", value: "guong-sang" },
  { id: "4", title: "Học tập", value: "hoc-tap" },
  { id: "5", title: "Công nghệ", value: "cong-nghe" },
];

export default function CategoryHeader({ selectedCategory, setSelectedCategory }) {
  return (
    <View className="flex-row items-center p-2 shadow-md">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            className="px-4 py-2"
            onPress={() => setSelectedCategory(category.value)}
          >
            <Text
              className={`text-base ${
                selectedCategory === category.value ? "font-bold text-white border-b-2 border-yellow-400" : "text-gray-200"
              }`}
            >
              {category.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}