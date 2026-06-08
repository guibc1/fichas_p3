import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MovieList from './Components/Movies2.jsx'

createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <MovieList />
  </StrictMode>,
)