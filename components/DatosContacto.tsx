import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DatosContacto() {
    return (
        <View style={estilos.contenedor}>
            <View style={estilos.fila}>
        <Ionicons name="location-outline" size={26} color="#FF6900" />
        <Text style={estilos.texto}>
          Connaught Place, Delhi, 110001
        </Text>
      </View>

      <View style={estilos.fila}>
        <Ionicons name="time-outline" size={26} color="#FF6900" />
        <Text style={estilos.texto}>
          08-00 to 22-00, All days of week
        </Text>
      </View>

      <View style={estilos.fila}>
        <Ionicons name="call-outline" size={26} color="#FF6900" />
        <Text style={estilos.texto}>
          1800-420-8400
        </Text>
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 25,
    gap: 22,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  texto: {
    fontSize: 15,
    color: '#333333',
    flex: 1,
  },
});