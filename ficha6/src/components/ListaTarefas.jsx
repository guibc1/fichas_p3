import { useState } from 'react';
import Tarefa from './Tarefa';

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === '') return;

    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa('');
  };

  // 🔹 Remover tarefa
  const removerTarefa = (index) => {
    const novasTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(novasTarefas);
  };

  return (
    <div>
      <h1>Lista de Tarefas</h1>

      <input
        type="text"
        placeholder="Nova tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
      />

      <button onClick={adicionarTarefa}>Adicionar</button>

      <ul>
        {tarefas.map((tarefa, index) => (
          <Tarefa
            key={index}
            texto={tarefa}
            onRemover={() => removerTarefa(index)}
          />
        ))}
      </ul>
    </div>
  );
}

export default ListaTarefas;