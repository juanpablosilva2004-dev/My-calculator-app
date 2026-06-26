import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import Display from './src/componentes/Display';
import Teclado from './src/componentes/Teclado';

export default function App() {

  const [valor, setValor] = useState('');

  function clicar(tecla) {

    
    if (tecla === 'AC') {
      setValor('');
      return;
    }

    
    if (tecla === '⌫') {
      setValor(valor.slice(0, -1));
      return;
    }

    
    if (tecla === '%') {

      if (!valor) return;

      try {
        const resultado = parseFloat(valor) / 100;
        setValor(resultado.toString());
      } catch {
        setValor('Erro');
      }

      return;
    }

    
    if (tecla === '=') {

      if (!valor) return;

      try {

        let expressao = valor;

        while (
          ['+', '-', '*', '/'].includes(
            expressao.slice(-1)
          )
        ) {
          expressao = expressao.slice(0, -1);
        }

        const resultado = eval(expressao);

        setValor(resultado.toString());

      } catch {
        setValor('Erro');
      }

      return;
    }

    
    setValor(valor + tecla);
  }

  return (
    <View style={styles.container}>

      <Display valor={valor} />

      <Teclado onPress={clicar} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems:"center"
  }
})