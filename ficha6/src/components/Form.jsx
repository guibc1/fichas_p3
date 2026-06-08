import { useState } from 'react';

function Form () {

  const [primeiroNome, setPrimeiroNome] = useState('');
  const [ultimoNome, setUltimoNome] = useState('');
  const [idade, setIdade] = useState('');
  const [email, setEmail] = useState('');
  const [tipo, setTipo] = useState('');
  const [aceitou, setAceitou] = useState(false);

  const handleSubmit = () => {
    if (
      primeiroNome === '' ||
      ultimoNome === '' ||
      idade === '' ||
      email === '' ||
      tipo === '' ||
      !aceitou
    ) {
      alert('Preenche todos os campos corretamente!');
      return;
    }

    alert('Formulário submetido com sucesso');
  };

  const handleReset = () => {
    setPrimeiroNome('');
    setUltimoNome('');
    setIdade('');
    setEmail('');
    setTipo('');
    setAceitou(false);
  };

  return (
    <div className="form-container">
      <h1>Formulário de Contacto</h1>

      <input
        type="text"
        placeholder="Primeiro Nome"
        value={primeiroNome}
        onChange={(e) => setPrimeiroNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Último Nome"
        value={ultimoNome}
        onChange={(e) => setUltimoNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="Idade"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />

      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="">Seleciona uma opção</option>
        <option value="informacao">Informação</option>
        <option value="reclamacao">Reclamação</option>
        <option value="recomendacao">Recomendação</option>
      </select>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={aceitou}
          onChange={(e) => setAceitou(e.target.checked)}
        />
        Li e concordo com os termos de uso e política de privacidade.
      </label>

      <div className="buttons">
        <button type="button" onClick={handleSubmit}>Submeter</button>
        <button type="button" onClick={handleReset}>Limpar</button>
      </div>
    </div>
  );
}

export default Form;