import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import RootCmp from './RootCmp'
import './assets/styles/main.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RootCmp />
    </BrowserRouter>
  </StrictMode>,
)
