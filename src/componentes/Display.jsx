import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Display({ valor }) {
  return (
    <View style={styles.display}>
      <Text style={styles.texto}>
        {valor || '0'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  display: {
    width: 340,
    height: 180,
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    backgroundColor: '#121212'
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 60,
  }
});