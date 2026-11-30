import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import PainelAvaliacao from "./components/PainelAvaliacao";

export default function App() {
  return (
    <View style={estilo.container}>
      <PainelAvaliacao/>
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
