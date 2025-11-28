import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaxManagement from './TaxManagement'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <TaxManagement/>
   </div>
  )
}

export default App
