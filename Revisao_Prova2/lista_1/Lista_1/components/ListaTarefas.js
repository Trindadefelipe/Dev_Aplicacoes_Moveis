import { useState } from "react";
import { View } from "react-native";
import ItemTarefa from "./ItemTarefa";


export default function ListaTarefas(){
  const [tarefas, setTarefas] = useState([
    {id: 1, title: 'Lavar louça'},
    {id: 2, title: 'Tirar o lixo'},
    {id: 3, title: 'Estudar para a prova'},
    {id: 4, title: 'Pescar'},
    {id: 5, title: 'Exercício'}
]);

  function removerTarefas(idRemover){
    setTarefas(tarefas.filter(item => item.id !== idRemover));
  }
  return(
    <View>
      {tarefas.map(item => (
        <ItemTarefa
          key={item.id}
          id={item.id}
          title={item.title}
          onRemover={removerTarefas}
        />
      ))}
    </View>
  );  
}



