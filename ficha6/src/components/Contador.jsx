import { useState } from 'react'

function Contador() {
  const [contador, setContador] = useState(0)

  const incContador = () => {
    setContador(contador + 1)
  }

  const decContador = () => {
    setContador(contador - 1)
  }

  return (
    <div>
      <h1>Contador</h1>

      <button onClick={decContador}>-</button>

      <span>{contador}</span>

      <button onClick={incContador}>+</button>
    </div>
  )
}

export default Contador