
import { useState } from "react";
import { api } from "../services/api";
import Checklist from "../components/Checklist";
import UploadFoto from "../components/UploadFoto";

export default function OrdemServico() {
  const [descricao, setDescricao] = useState("");
  const [foto, setFoto] = useState<any>();

  async function salvar() {
    const form = new FormData();
    form.append("descricao", descricao);
    if (foto) form.append("foto", foto);
    await api.post("/os", form);
    alert("OS criada");
  }

  return (
    <div>
      <h2>Nova OS</h2>
      <textarea onChange={e => setDescricao(e.target.value)} />
      <Checklist />
      <UploadFoto onFile={setFoto} />
      <button onClick={salvar}>Salvar</button>
    </div>
  );
}
