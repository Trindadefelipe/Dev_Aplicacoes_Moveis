import { Text, View } from "react-native";


export default function TelaB({route}){
  const {nome} = route.params;
  return(
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Olá, eu sou {nome}!</Text>
    </View>
  )
}