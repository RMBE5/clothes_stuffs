import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './styles/globals.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('找不到 #root 容器，index.html 可能未正確載入')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
