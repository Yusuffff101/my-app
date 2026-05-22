import { useState } from 'react'
//import './App.css'

function App() {
  const [color, setColor] = useState("green")

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed bottom-10 left-30 right-30 flex flex-wrap justify-center gap-4 rounded" style={{backgroundColor: 'white'}}>
        <button onClick={() => setColor("red")}>Red</button>
        <button onClick={() => setColor("green")}>Green</button>
        <button onClick={() => setColor("blue")}>Blue</button>
        <button onClick={() => setColor("olive")}>Olive</button>
      </div>
    </div>
  )
}

export default App
