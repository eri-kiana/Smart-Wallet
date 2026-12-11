import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import History from './components/History'
import Price from './components/Price'
import Transaction from './components/Transaction'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/history' element={<History/>}/>
      <Route path='/prices' element={<Price/>}/>
      <Route path='/transaction' element={<Transaction/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
