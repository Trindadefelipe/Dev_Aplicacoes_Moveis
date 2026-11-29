import { Button, View,StyleSheet, Text } from "react-native";


export default function ItemTarefa({id, title, onRemover}){
  return(
    <View>
      <Text>{title}</Text>
      <Button
        title="Remover Tarefa"
        onPress={() => onRemover(id)}
      />
    </View>
  );  
}