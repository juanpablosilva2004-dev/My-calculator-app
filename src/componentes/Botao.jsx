import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Botao({ texto, onPress }) {

  let corBotao = '#2C2C2C';

  if (['+', '-', '*', '/'].includes(texto)) {
    corBotao = '#FF9500';
  }

  if (texto === 'C') {
    corBotao = '#A5A5A5';
  }

  if (texto === '=') {
    corBotao = '#34C759';
  }

  return (
    <TouchableOpacity
      style={[styles.botao, { backgroundColor: corBotao }]}
      onPress={() => onPress(texto)}
      activeOpacity={0.7}
    >
      <Text style={styles.texto}>
        {texto}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    width: 75,
    height: 75,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 3
  },

  texto: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold'
  }
});