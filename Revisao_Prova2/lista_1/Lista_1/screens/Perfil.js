import { Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TelaA from "./TelaA";
import TelaB from "./TelaB";
const Stack = createNativeStackNavigator();

export default function Perfil() {
  return (
      <Stack.Navigator>
        <Stack.Screen name="TelaA" component={TelaA} />
        <Stack.Screen name="TelaB" component={TelaB} />
      </Stack.Navigator>
  );
}
