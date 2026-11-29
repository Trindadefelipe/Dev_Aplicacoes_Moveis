import { Button, View } from "react-native";

export default function TelaA({navigation}) {
  return (
    <View>
      <Button
        title="Enviar para tela B"
        onPress={() => {
          navigation.navigate("TelaB", { nome: "Felipe Trindade" });
        }}
      />
    </View>
  );
}
