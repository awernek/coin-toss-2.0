import React from 'react';
import { Animated, Image, StyleSheet } from 'react-native';

interface CoinProps {
  side: 'front' | 'back';
  images: { front: any; back: any };
  animating: boolean;
}

export default function Coin({ side, images, animating }: CoinProps) {
  // Animação simples de rotação
  // Para MVP, pode ser aprimorado com react-native-reanimated
  return (
    <Animated.View style={{ transform: [{ rotateY: animating ? '360deg' : '0deg' }] }}>
      <Image source={side === 'front' ? images.front : images.back} style={styles.coin} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  coin: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
});
