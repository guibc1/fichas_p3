import Mensagem from './components/Mensagem'
import AlterarTexto from './components/AlterarTexto'
import Contador from './components/Contador'
import Form from './components/Form'
import ListaTarefas from './components/ListaTarefas'
import './App.css'

function App() {
  return (
    <>
      <Mensagem nome="Maria" />
      <Mensagem nome="João" />
      <Mensagem nome="Ana" />

      <AlterarTexto />
      <Contador />
      <Form />
      <ListaTarefas />
    </>
  )
}

export default App