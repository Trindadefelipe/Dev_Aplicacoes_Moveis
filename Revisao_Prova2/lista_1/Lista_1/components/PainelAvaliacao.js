import { useState } from "react";
import EstrelaAvaliacao from "./EstrelaAvaliacao";

export default function PainelAvaliacao() {
  const [nota, setNota] = useState(1);

  function aumentarNota() {
    setNota(nota + 1);
  }

  return <EstrelaAvaliacao nota={nota} aumentarNota={aumentarNota} />;
}
