// AsyncStorage para salvar preferências do usuário
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setItem(key: string, value: string) {
  await AsyncStorage.setItem(key, value);
}

export async function getItem(key: string) {
  return await AsyncStorage.getItem(key);
}
