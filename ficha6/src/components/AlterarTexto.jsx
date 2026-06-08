import { useState } from 'react';

function AlterarTexto() {

  const [mensagem, setMensagem] = useState("Clique no botão para alterar a mensagem");

  return (
    <div>
      <p>{mensagem}</p>

      <button onClick={() => setMensagem("Obrigado por clicares!")}>
        Alterar mensagem
      </button>

      <button onClick={() => setMensagem("Clique no botão para alterar a mensagem")}>
        Reset
      </button>
    </div>
  );
}

export default AlterarTexto;