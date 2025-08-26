
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, useColorScheme, Alert } from 'react-native';
import Coin from '../components/Coin';
import Button from '../components/Button';
import { Audio } from 'expo-av';
import Animated, { Easing } from 'react-native-reanimated';

const coinImages = {
  front: require('../assets/images/coin_front.png'),
  back: require('../assets/images/coin_back.png'),
};

export default function HomeScreen() {
  const [result, setResult] = useState<string | null>(null);
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [animating, setAnimating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const spin = useRef(new Animated.Value(0)).current;
  const colorScheme = useColorScheme();

  const playSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/sounds/coin_flip.mp3')
      );
      await sound.playAsync();
    } catch (e) {
      setError('Falha ao reproduzir som.');
    }
  };

  const tossCoin = async () => {
    setAnimating(true);
    setError(null);
    try {
      Animated.timing(spin, {
        toValue: 1,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(async () => {
        const isFront = Math.random() < 0.5;
        setSide(isFront ? 'front' : 'back');
        setResult(isFront ? 'Cara' : 'Coroa');
        await playSound();
        spin.setValue(0);
        setAnimating(false);
      });
    } catch (e) {
      setError('Erro ao animar moeda.');
      setAnimating(false);
    }
  };

  const backgroundColor = colorScheme === 'dark' ? '#222' : '#fff';
  const resultColor = result === 'Cara' ? '#007AFF' : '#FF9500';

  return (
    <View style={[styles.container, { backgroundColor }]}> 
      <Animated.View style={{
        transform: [{ rotateY: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }],
      }}>
        <Coin side={side} images={coinImages} animating={animating} />
      </Animated.View>
      <Button title="Jogar" onPress={tossCoin} disabled={animating} highlight />
      {result && (
        <Text style={[styles.result, { color: resultColor }]}>{result}</Text>
      )}
      {error && (
        <Text style={styles.error}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  result: {
    marginTop: 24,
    fontSize: 32,
    fontWeight: 'bold',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  error: {
    marginTop: 16,
    color: '#FF3B30',
    fontSize: 16,
    textAlign: 'center',
  },
});
