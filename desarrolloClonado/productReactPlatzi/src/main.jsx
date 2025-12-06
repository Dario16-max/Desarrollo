import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx' // aca estoy importando el contenido principal de mi aplicacion

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// sin esta parte react no sabria donde dibujar mi aplicacion en el html.