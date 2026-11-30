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
  const [erro, setErro] = useState("");
  const livro = {
    titulo: titulo,
    autor: autor,
    ano_publicado: ano_publicado,
    disponivel: disponivel,
  };

  function salvar() {
    if (autor === "" || titulo === "") {
      setErro("Atenção: Título e Autor são campos obrigatórios!");
      return;
    }

    setErro("");
    alert(JSON.stringify(livro, null, 2));
  }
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

      {erro ? (
        <Text style={{ color: "red", marginVertical: 8 }}>{erro}</Text>
      ) : null}
      <Button title="Salvar" onPress={salvar} />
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
