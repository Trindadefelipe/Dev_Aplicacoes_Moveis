import { useState } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Contador from "./components/Contador";

export default function App() {
  const [contadorA, setContadorA] = useState(0);
  const [contadorB, setContadorB] = useState(0);
  return (
    <View style={estilo.container}>
      <Contador
        nome="Contador A"
        contador={contadorA}
        onIncrementar={() => (setContadorA(contadorA + 1))}
      />
      <Contador
        nome="Contador B"
        contador={contadorB}
        onIncrementar={() => (setContadorB(contadorB + 1))}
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
