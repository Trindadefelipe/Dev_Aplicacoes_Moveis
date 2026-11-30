import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import livros from "./livros.json";

export default function App() {
  return (
    <View style={estilo.container}>
      <FlatList
        data={livros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{ padding: 10, borderBottomWidth: 1, borderColor: "#ccc" }}
          >
            <Text style={{ fontWeight: "bold" }}>{item.titulo}</Text>
            <Text>Autor: {item.autor}</Text>
            <Text>Ano: {item.ano_publicacao}</Text>
            <Text>Disponível: {item.disponivel}</Text>
          </View>
        )}
      />
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0E68C",
    alignItems: "center",
    justifyContent: "center",
  },
});
