import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Encabezado() {
  return (
    <View style={estilos.contenedor}>
      <Ionicons name="arrow-back" size={26} color="black" />
      <Text style={estilos.titulo}>Contact Us</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    gap: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },
});