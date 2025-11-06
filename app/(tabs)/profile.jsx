import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ImageBackground, Modal, Image } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState({ full_name: '', role: '' });
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (e) {
        // Nếu có lỗi khi lấy user, giữ nguyên user mặc định
        console.error('Không thể lấy thông tin user:', e);
      }
    };
    fetchUser();
  }, []);

  const menuItems = [
    {
      title: 'Thông tin người dùng',
      icon: 'id-card',
      onPress: () => setShowDetail(true)
    },
    {
      title: 'Cài đặt',
      icon: 'cog',
      onPress: () => console.log('Cài đặt')
    },
    {
      title: 'Thông tin ứng dụng',
      icon: 'info-circle',
      onPress: () => console.log('Thông tin ứng dụng')
    },
    {
      title: 'Đăng xuất',
      icon: 'sign-out',
      onPress: () => {
        // Xử lý đăng xuất ở đây
        router.replace('/(auth)/login');
      }
    }
  ];

  const MenuItem = ({ title, icon, onPress }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
    >
      <View style={styles.menuItemContent}>
        <FontAwesome name={icon} size={24} color="#2068A6" />
        <Text style={styles.menuItemText}>{title}</Text>
      </View>
      <FontAwesome name="angle-right" size={24} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={require("../../assets/images/profile.jpg")}
        style={[StyleSheet.absoluteFillObject, { opacity: 1.0 }]}
        resizeMode="cover"
      />
      <SafeAreaView style={styles.content}>
        {/* User Info Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <FontAwesome name="user-circle" size={80} color="#2068A6" />
          </View>
          <Text style={styles.userName}>{user.full_name || "Tên người dùng"}</Text>
          <Text style={styles.userRole}>{user.role || "Chức vụ"}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <MenuItem
              key={index}
              title={item.title}
              icon={item.icon}
              onPress={item.onPress}
            />
          ))}
        </View>
      </SafeAreaView>

      <Modal
        visible={showDetail}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDetail(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: 20,
            padding: 24,
            width: '85%',
            alignItems: 'center'
          }}>
            <Image
              source={require('../../assets/images/profile.jpg')}
              style={{ width: 120, height: 120, borderRadius: 60, marginBottom: 16 }}
              resizeMode="cover"
            />
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8 }}>{user.full_name || "Chưa có tên"}</Text>
            <Text style={{ fontSize: 16, marginBottom: 4 }}>Ngày sinh: {user.date_of_birth || "Chưa cập nhật"}</Text>
            <Text style={{ fontSize: 16, marginBottom: 4 }}>Ngày vào Đoàn: {user.joining_date || "Chưa cập nhật"}</Text>
            <Text style={{ fontSize: 16, marginBottom: 4 }}>Chức vụ: {user.role || "Chưa cập nhật"}</Text>
            <Text style={{ fontSize: 16, marginBottom: 12 }}>Đơn vị: {user.unit || "Chưa cập nhật"}</Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#2068A6',
                borderRadius: 10,
                paddingVertical: 8,
                paddingHorizontal: 24,
                marginTop: 8
              }}
              onPress={() => setShowDetail(false)}
            >
              <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2068A6',
    marginBottom: 5,
  },
  userRole: {
    fontSize: 16,
    color: '#666',
  },
  menuContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
}); 