
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, useColorScheme, Alert } from 'react-native';

const skins = [
  {
    id: 'basic',
    name: 'Básica',
    imageFront: require('../assets/images/coin_front.png'),
    imageBack: require('../assets/images/coin_back.png'),
    isPremiumOnly: false,
  },
  {
    id: 'gold',
    name: 'Ouro',
    imageFront: require('../assets/images/coin_gold_front.png'),
    imageBack: require('../assets/images/coin_gold_back.png'),
    isPremiumOnly: true,
  },
];

export default function SettingsScreen() {
  const [selectedSkin, setSelectedSkin] = useState('basic');
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'dark' ? '#222' : '#fff';

  const handleSkinSelect = (skinId: string, isPremium: boolean) => {
    if (isPremium) {
      Alert.alert('Premium', 'Esta skin está disponível apenas para usuários premium.');
      return;
    }
    setSelectedSkin(skinId);
  };

  return (
    <View style={[styles.container, { backgroundColor }]}> 
      <Text style={styles.title}>Configurações</Text>
      <Text style={styles.subtitle}>Escolha sua skin favorita:</Text>
      <FlatList
        data={skins}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.skinItem, selectedSkin === item.id && styles.selectedSkin, item.isPremiumOnly && styles.premiumSkin]}
            onPress={() => handleSkinSelect(item.id, item.isPremiumOnly)}
            activeOpacity={0.7}
          >
            <Image source={item.imageFront} style={styles.skinImage} />
            <Text style={styles.skinName}>{item.name}</Text>
            {item.isPremiumOnly && <Text style={styles.locked}>Premium</Text>}
          </TouchableOpacity>
        )}
      />
      <Text style={styles.previewTitle}>Pré-visualização:</Text>
      <View style={styles.previewArea}>
        <Image source={skins.find(s => s.id === selectedSkin)?.imageFront} style={styles.previewImage} />
        <Image source={skins.find(s => s.id === selectedSkin)?.imageBack} style={styles.previewImage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#007AFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  skinItem: {
    alignItems: 'center',
    marginHorizontal: 12,
    padding: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    width: 100,
  },
  selectedSkin: {
    borderColor: '#007AFF',
    backgroundColor: '#e6f0ff',
  },
  premiumSkin: {
    opacity: 0.5,
    borderColor: '#FFD700',
  },
  skinImage: {
    width: 48,
    height: 48,
    marginBottom: 4,
  },
  skinName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  locked: {
    fontSize: 12,
    color: '#FF9500',
    marginTop: 2,
  },
  previewTitle: {
    marginTop: 24,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  previewArea: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 16,
  },
  previewImage: {
    width: 64,
    height: 64,
    marginHorizontal: 8,
  },
});
