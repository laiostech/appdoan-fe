import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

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

  const renderFeaturedGame = (game) => (
    <TouchableOpacity
      key={game.id}
      style={styles.featuredItem}
      onPress={() => handleGamePress(game)}
    >
      <Image source={game.image} style={styles.featuredIcon} resizeMode="cover" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/games/bg.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.3)']}
          style={styles.overlay}
        >
          <SafeAreaView style={styles.safeArea}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

              {/* Featured Games Horizontal List - Top Section */}
              <View style={styles.featuredContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredScroll}>
                  {games.slice(0, 5).map(renderFeaturedGame)}
                </ScrollView>
              </View>
              <View style={styles.featuredContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredScroll}>
                  {games.slice(6, 10).map(renderFeaturedGame)}
                </ScrollView>
              </View>

              <View style={styles.introSection}>
                <Text style={styles.subtitle}>DÀNH CHO CÁN BỘ, CHIẾN SĨ</Text>
                <Text style={styles.mainTitle}>TRÒ CHƠI TRÍ TUỆ QUÂN SỰ</Text>
              </View>

              {/* White Sheet Container for the main list */}
              <View style={styles.gamesListContainer}>
                <Text style={styles.description}>
                  <Text style={{ color: '#000000', fontWeight: 'bold' }}>Các trò chơi trí tuệ quân sự</Text>
                  <Text style={{ color: '#666666' }}> là các hoạt động nhằm kích thích tư duy, giúp cán bộ, chiến sĩ rèn luyện khả năng suy luận, giải quyết vấn đề và sáng tạo. Đồng thời giúp người chơi ôn luyện các kiến thức về chính trị, quân sự,...</Text>
                </Text>
                <View style={styles.gamesList}>
                  {games.map(renderGameItem)}
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    marginBottom: 20,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  featuredContainer: {
    paddingTop: 10,
    marginBottom: 10,
  },
  featuredScroll: {
    paddingHorizontal: 20,
    gap: 15,
  },
  featuredItem: {
    elevation: 5,
  },
  featuredIcon: {
    width: 75,
    height: 75,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.2)',
  },
  introSection: {
    marginTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  mainTitle: {
    fontSize: 26,
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    lineHeight: 32,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  gamesListContainer: {
    backgroundColor: '#ffffff',
    minHeight: 500,
    paddingTop: 10,
  },
  gamesList: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  gameItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
  },
  gameIcon: {
    width: 55,
    height: 55,
    borderRadius: 12,
    marginRight: 15,
    backgroundColor: '#f5f5f5',
  },
  gameInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  gameName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  downloadButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 70,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  downloadButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
  },
});