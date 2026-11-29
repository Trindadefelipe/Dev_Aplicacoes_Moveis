import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <View style={estilo.container}>
      <TextInput
        placeholder="Usuário"
        onChangeText={setUsuario}
        value={usuario}
      />
      <TextInput
        placeholder="Senha"
        onChangeText={setSenha}
        value={senha}
        secureTextEntry={!mostrarSenha}
      />

      <TouchableOpacity
        onPress={() => {
          setMostrarSenha(!mostrarSenha);
        }}
      >
        <Text>Mostrar Senha</Text>
      </TouchableOpacity>

      <Button
        color="#2E8B57"
        title="Acessar"
        disabled={usuario === "" || senha === ""}
        onPress={TelaA}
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
