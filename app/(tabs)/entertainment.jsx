import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const games = [
  { id: 1, name: 'Trivia: Câu hỏi và đáp án', image: require('../../assets/games/game1.png') },
  { id: 2, name: 'Fleet Battle', image: require('../../assets/games/game2.avif') },
  { id: 3, name: 'Art of War 3: Chiến thuật RTS', image: require('../../assets/games/game3.jpg') },
  { id: 4, name: 'Hỏi và đáp: QuizzLand', image: require('../../assets/games/game4.jpg') },
  { id: 5, name: 'Tìm hiểu lịch sử Việt Nam', image: require('../../assets/games/game6.jpg') },
  { id: 6, name: 'Cờ vua', image: require('../../assets/games/game7.png') },
  { id: 7, name: 'Thanh niên Việt nam', image: require('../../assets/games/game8.png') },
  { id: 8, name: '2048', image: require('../../assets/games/game9.png') },
  { id: 10, name: 'Xếp hình', image: require('../../assets/games/game10.jpg') },
  { id: 11, name: 'Words With Friends Word Game', image: require('../../assets/games/game11.png') }
];

export default function Entertainment() {
  const handleGamePress = (game) => {
    console.log('Pressed game:', game.name);
    // Có thể thêm navigation hoặc modal để mở game
  };

  const renderGameItem = (game) => (
    <View key={game.id} style={styles.gameItem}>
      <Image source={game.image} style={styles.gameIcon} resizeMode="cover" />
      
      <View style={styles.gameInfo}>
        <Text style={styles.gameName} numberOfLines={1}>{game.name}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.downloadButton} 
        onPress={() => handleGamePress(game)}
      >
        <Text style={styles.downloadButtonText}>Nhận</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header Image - không bọc SafeAreaView để sát mép trên */}
      <Image 
        source={require('../../assets/images/header-entertainment.png')} 
        style={styles.headerImage}
        resizeMode="stretch"
      />
      {/* SafeAreaView chỉ bọc phần nội dung bên dưới */}
      <SafeAreaView style={styles.safeContainer} edges={['left', 'right', 'bottom']}>
        <ScrollView style={styles.gamesContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.gamesList}>
            {games.map(renderGameItem)}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerImage: {
    width: '100%',
    height: 400,
  },
  safeContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  gamesContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  gamesList: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  gameItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
  },
  gameIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 15,
  },
  gameInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  gameName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  downloadButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 60,
    alignItems: 'center',
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
}); 