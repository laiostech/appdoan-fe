import React from 'react';
import { View, Text, ImageBackground, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TabHeader = ({ title, children, backgroundImage }) => {
  const defaultImage = require('../assets/images/header.jpg');
  
  return (
    <View style={styles.headerWrapper}>
      <ImageBackground 
        source={backgroundImage || defaultImage}
        style={styles.headerBackground}
        resizeMode="cover"
      >
        <SafeAreaView 
          edges={['top']} 
          style={[styles.safeArea, Platform.OS === 'android' && styles.androidPadding]}
        >
          <Text style={styles.title}>{title}</Text>
          {children}
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  headerWrapper: {
    overflow: 'hidden',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerBackground: {
    width: '100%',
  },
  safeArea: {
    paddingBottom: 12,
  },
  androidPadding: {
    paddingTop: 35,
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
});

export default TabHeader;
