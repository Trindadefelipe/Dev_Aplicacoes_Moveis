import { useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [ano_publicado, setAno_publicado] = useState("");
  const [disponivel, setDisponivel] = useState("");
  const livro = {
    titulo: titulo,
    autor: autor,
    ano_publicado: ano_publicado,
    disponivel: disponivel,
  };
  return (
    <View style={estilo.container}>
      <TextInput placeholder="Título" onChangeText={setTitulo} value={titulo} />
      <TextInput placeholder="Autor" onChangeText={setAutor} value={autor} />
      <TextInput
        placeholder="Ano publicado"
        onChangeText={setAno_publicado}
        value={ano_publicado}
      />
      <TextInput
        placeholder="Disponível"
        onChangeText={setDisponivel}
        value={disponivel}
      />

      <Button
        title="Salvar"
        onPress={() => alert(JSON.stringify(livro, null, 2))}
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
