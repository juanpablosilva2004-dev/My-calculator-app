import React from 'react';
import { View, StyleSheet } from 'react-native';
import Botao from './Botao';

export default function Teclado({ onPress }) {
  return (
    <View style={styles.container}>

      <View style={styles.linha}>
        <Botao texto="AC" onPress={onPress} />
        <Botao texto="⌫" onPress={onPress} />
        <Botao texto="%" onPress={onPress} />
        <Botao texto="/" onPress={onPress} />
      </View>

      <View style={styles.linha}>
        <Botao texto="7" onPress={onPress} />
        <Botao texto="8" onPress={onPress} />
        <Botao texto="9" onPress={onPress} />
        <Botao texto="*" onPress={onPress} />
      </View>

      <View style={styles.linha}>
        <Botao texto="4" onPress={onPress} />
        <Botao texto="5" onPress={onPress} />
        <Botao texto="6" onPress={onPress} />
        <Botao texto="-" onPress={onPress} />
      </View>

      <View style={styles.linha}>
        <Botao texto="1" onPress={onPress} />
        <Botao texto="2" onPress={onPress} />
        <Botao texto="3" onPress={onPress} />
        <Botao texto="+" onPress={onPress} />
      </View>

      <View style={styles.linha}>
        <Botao texto="0" onPress={onPress} />
        <Botao texto="." onPress={onPress} />
        <Botao texto="=" onPress={onPress} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 3
  }
});