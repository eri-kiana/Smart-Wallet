import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Contextprovider from './components/Contextprovider.jsx'
import TransactionProvider from './components/reducer/TransactionProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Contextprovider>
      <TransactionProvider>
        <App />
      </TransactionProvider>     
    </Contextprovider>
  </StrictMode>,
)
