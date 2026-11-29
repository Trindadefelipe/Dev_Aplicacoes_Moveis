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
  const [contador, setContador] = useState(0);
  return (
    <View style={estilo.container}>
      <Text>{contador}</Text>

      <Button
        title="Somar 5"
        onPress={() => (
          setContador(contador + 5)
        )}
      />
      <TouchableOpacity
        onPress={() => (
          setContador(contador + (-2))
        )}
      >
        <Text>Somar -2</Text>
      </TouchableOpacity>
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
