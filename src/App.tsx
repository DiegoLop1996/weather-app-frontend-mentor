import { useState } from 'react'
import Button from './components/button/Button'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Button 
      type="quiet"
      text="Click me"
      onClick={() => setCount(count + 1)}
    />
   </div>
  )
}

export default App
