import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, SafeAreaView, Platform, ImageBackground, Modal, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { API_CONFIG, apiRequest } from "../../config/api";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignUpScreen() {

  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [unit, setUnit] = useState("");
  const [dateOfBirthISO, setDateOfBirthISO] = useState("");
  const [joiningDateISO, setJoiningDateISO] = useState("");

  const handleSignUp = async () => {
    // Validation
    if (!fullName || !username || !password || !role) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Map role display names to backend values
    const roleMapping = {
      "Đoàn viên": "doan-vien",
      "Cán bộ quản lý Đoàn": "can-bo"
    };

    try {
      const data = await apiRequest(API_CONFIG.ENDPOINTS.REGISTER, {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName,
          username: username,
          password: password,
          date_of_birth: dateOfBirthISO, // Sử dụng biến ISO
          joining_date: joiningDateISO,   // Sử dụng biến ISO
          unit: unit,
          role: roleMapping[role],
        }),
      });

      // Lưu user vào AsyncStorage nếu backend trả về user
      if (data && (data.user || data.full_name)) {
        await AsyncStorage.setItem('user', JSON.stringify(data.user || data));
      }

      console.log("Sign up successful:", data);
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      router.replace("(tabs)/news"); 
    } catch (error) {
      console.error("Error signing up:", error);
      alert("Đăng ký thất bại: " + (error.message || "Vui lòng thử lại."));
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/bg.png")}
      className="flex-1"
      resizeMode="cover"
    >
      <SafeAreaView className="flex-1">
        <ScrollView contentContainerStyle={{flexGrow: 1}} showsVerticalScrollIndicator={false}>
          <View className="flex-1 items-center justify-center px-6 py-8">

            {/* Sign Up Form */}
            <View className="w-full max-w-sm rounded-3xl p-6 mt-40"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    ...Platform.select({
                      ios: {
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 10 },
                        shadowOpacity: 0.25,
                        shadowRadius: 20,
                      },
                      android: {
                        elevation: 20,
                      },
                      web: {
                        boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.25)',
                      },
                    }),
                  }}>
              
              <Text className="text-xl font-bold text-gray-800 text-center mb-5">Đăng ký</Text>
              
              {/* Full Name Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Tên người dùng</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Nhập tên đầy đủ"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: fullName ? '#27AE60' : '#E5E5E5',
                    }}
                    value={fullName}
                    onChangeText={setFullName}
                    autoCapitalize="words"
                  />
                </View>
              </View>

              {/* Username Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Tài khoản</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Nhập tài khoản"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: username ? '#27AE60' : '#E5E5E5',
                    }}
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Mật khẩu</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Nhập mật khẩu"
                    placeholderTextColor="#999"
                    secureTextEntry={!showPassword}
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 pr-12 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: password ? '#27AE60' : '#E5E5E5',
                    }}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity 
                    className="absolute right-4 top-4"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text className="text-gray-500 text-lg opacity-30">{showPassword ? 'Ẩn' : 'Hiện'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {/* Date of Birth Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Ngày sinh</Text>
                <View className="relative">
                  <TextInput
                    placeholder="DD/MM/YYYY"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: dateOfBirth ? '#27AE60' : '#E5E5E5',
                    }}
                    value={dateOfBirth}
                    onChangeText={(text) => {
                      // Loại bỏ ký tự không phải số
                      let raw = text.replace(/\D/g, '');
                      let formatted = raw;
                      if (raw.length > 2) formatted = raw.slice(0,2) + '/' + raw.slice(2);
                      if (raw.length > 4) formatted = formatted.slice(0,5) + '/' + raw.slice(4,8);
                      if (formatted.length > 10) formatted = formatted.slice(0,10);

                      setDateOfBirth(formatted);

                      // Chỉ set ISO khi đủ 10 ký tự và đúng định dạng
                      if (formatted.length === 10) {
                        const [day, month, year] = formatted.split('/');
                        if (day && month && year && year.length === 4) {
                          setDateOfBirthISO(`${year}-${month}-${day}`);
                        } else {
                          setDateOfBirthISO("");
                        }
                      } else {
                        setDateOfBirthISO("");
                      }
                    }}
                    keyboardType="numeric"
                    maxLength={10}
                  />
                </View>
              </View>
              {/* Joining Date Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Ngày tham gia Đoàn</Text>
                <View className="relative">
                  <TextInput
                    placeholder="DD/MM/YYYY"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 pr-12 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: joiningDate ? '#27AE60' : '#E5E5E5',
                    }}
                    value={joiningDate}
                    onChangeText={(text) => {
                      // Loại bỏ ký tự không phải số
                      let raw = text.replace(/\D/g, '');
                      let formatted = raw;
                      if (raw.length > 2) formatted = raw.slice(0,2) + '/' + raw.slice(2);
                      if (raw.length > 4) formatted = formatted.slice(0,5) + '/' + raw.slice(4,8);
                      if (formatted.length > 10) formatted = formatted.slice(0,10);

                      setJoiningDate(formatted);

                      // Chỉ set ISO khi đủ 10 ký tự và đúng định dạng
                      if (formatted.length === 10) {
                        const [day, month, year] = formatted.split('/');
                        if (day && month && year && year.length === 4) {
                          setJoiningDateISO(`${year}-${month}-${day}`);
                        } else {
                          setJoiningDateISO("");
                        }
                      } else {
                        setJoiningDateISO("");
                      }
                    }}
                    keyboardType="numeric"
                    maxLength={10}
                  />
                </View>
              </View>
              {/* Unit Input */}
              <View className="mb-3">
                <Text className="text-gray-700 font-semibold mb-1">Nơi sinh hoạt Đoàn</Text>
                <View className="relative">
                  <TextInput
                    placeholder="Lưu ý: Nhập chính xác đến Chi đoàn mà đoàn viên Sinh hoạt"
                    placeholderTextColor="#999"
                    className="w-full bg-gray-50 border-2 border-gray-200 p-4 rounded-2xl text-gray-800 text-base"
                    style={{
                      borderColor: unit ? '#27AE60' : '#E5E5E5',
                    }}
                    value={unit}
                    onChangeText={setUnit}
                  />
                </View>
              </View>

              {/* Role Input */}
              <View className="mb-4">
                <Text className="text-gray-700 font-semibold mb-1">Chức vụ</Text>
                <TouchableOpacity
                  onPress={() => setShowRoleModal(true)}
                  style={{
                    borderWidth: 1,
                    borderColor: role ? '#27AE60' : '#E5E5E5',
                    borderRadius: 16,
                    backgroundColor: 'white',
                    padding: 15,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Text style={{
                    fontSize: 16,
                    color: role ? 'black' : '#999'
                  }}>
                    {role || "Chọn chức vụ..."}
                  </Text>
                  <Text style={{ fontSize: 16, color: 'gray' }}>▼</Text>
                </TouchableOpacity>
              </View>

              {/* Role Selection Modal */}
              <Modal
                visible={showRoleModal}
                transparent={true}
                onRequestClose={() => setShowRoleModal(false)}
              >
                <TouchableOpacity 
                  style={{
                    flex: 1,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                  onPress={() => setShowRoleModal(false)}
                >
                  <View style={{
                    backgroundColor: 'white',
                    borderRadius: 8,
                    width: '80%',
                    overflow: 'hidden'
                  }}>
                    <FlatList
                      data={[
                        "Đoàn viên",
                        "Cán bộ quản lý Đoàn"
                      ]}
                      keyExtractor={(item) => item}
                      renderItem={({ item, index }) => (
                        <TouchableOpacity
                          onPress={() => {
                            setRole(item);
                            setShowRoleModal(false);
                          }}
                          style={{
                            padding: 15,
                            borderBottomWidth: index === 1 ? 0 : 1,
                            borderBottomColor: '#f0f0f0',
                            backgroundColor: 'white'
                          }}
                        >
                          <Text style={{ fontSize: 16 }}>{item}</Text>
                        </TouchableOpacity>
                      )}
                      scrollEnabled={false}
                    />
                  </View>
                </TouchableOpacity>
              </Modal>

              {/* Sign Up Button */}
              <TouchableOpacity
                onPress={handleSignUp}
                className="w-full rounded-2xl p-4 mb-4"
                style={{
                  backgroundColor: '#327AB7',
                  ...Platform.select({
                    ios: {
                      shadowColor: '#327AB7',
                      shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: 0.4,
                      shadowRadius: 12,
                    },
                    android: {
                      elevation: 8,
                    },
                    web: {
                      boxShadow: '0px 6px 12px rgba(50, 122, 183, 0.4)',
                    },
                  }),
                }}
              >
                <Text className="text-white text-xl font-bold text-center">ĐĂNG KÝ</Text>
              </TouchableOpacity>

              {/* Login Link */}
              <View className="items-center">
                <TouchableOpacity onPress={() => router.push("login")}>
                  <Text className="text-gray-600">
                    Đã có tài khoản? {' '}
                    <Text className="text-green-600 font-bold">Đăng nhập ngay</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Footer */}
            <View className="mt-6 items-center">
              <Text className="text-white text-sm opacity-80">
                Bằng việc đăng ký, bạn đồng ý với
              </Text>
              <TouchableOpacity>
                <Text className="text-white font-bold underline">Điều khoản sử dụng</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
