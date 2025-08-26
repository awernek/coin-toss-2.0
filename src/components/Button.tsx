import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';


interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  highlight?: boolean;
}

export default function Button({ title, onPress, disabled, highlight }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, highlight && styles.highlight, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  highlight: {
    borderWidth: 2,
    borderColor: '#FFD700',
    backgroundColor: '#007AFF',
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabled: {
    backgroundColor: '#aaa',
    borderColor: '#aaa',
  },
});
