import { Text, Button, View } from "react-native";

export default function EstrelaAvaliacao({ nota, aumentarNota }) {
  return (
    <View>
      <Text>Nota atual: {nota}</Text>
      <Button title="+" onPress={aumentarNota}/>
    </View>
  );
}
