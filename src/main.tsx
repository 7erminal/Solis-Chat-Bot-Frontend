import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import AskThanos from './Ask_Thanos.tsx';
import './assets/main.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AskThanos />
  </StrictMode>,
)
