import { Button, Text, View } from "react-native";

export default function Contador({ nome, contador, onIncrementar }) {
  return (
    <View>
      <Text>
        {nome} - {contador}
      </Text>
      <Button
        title="Incrementar"
        onPress={onIncrementar}
      />
    </View>
  );
}
