import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-green-300'>
        <h1> Welcome to my New App</h1>
        <button className= 'm-4' onClick={() => setCount(count + 1)}>
          Click me!
        </button>
        <button className= 'm-4' onClick={() => setCount(count -1)}>
          Dont click me!!
        </button>
        <p> Count: {count} </p>
      </div>
    </>
  )
}

export default App
