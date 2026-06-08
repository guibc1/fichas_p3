function Tarefa({ texto, onRemover }) {
  return (
    <li>
      {texto}
      <button onClick={onRemover}>Remover</button>
    </li>
  );
}

export default Tarefa;