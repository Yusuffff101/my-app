import { useState,useCallback,useEffect} from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState("");
  const [numbr, setNumbr] = useState(false);
  const [char, setChar] = useState(false);
  const [length, setLength] = useState("");

  const passGenerator = useCallback(() => {
    let pass ="";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    const num = Number(length)
    if (numbr) str += "0123456789";
    if (char) str += "!@#$%^&*(){}[]";
    
    for (let index = 0; index < num; index++) {
      let i = Math.floor(Math.random()* str.length + 1);
      pass += str.charAt(i);  
    }
    setPassword(pass);
  }, [numbr, char, length, setPassword])
  useEffect(() => {passGenerator()}, [numbr, char, length, passGenerator])
  return (
    <>
      <div className='p-4 m-4 rounded-3xl text-white' style={{backgroundColor: "green"}}>
        <input
        type="text"
        value={password}
        //placeholder='password'
        readOnly/>
      </div>
      <div className='p-4'>
        <input className='m-2'
        type="range"
        min={6}
        max={100}
        value = {length}
        onChange={(e)=> {setLength(e.target.value)}}/>
        <label> {length}</label>        
        <input className='m-2'
        type="checkbox"
        defaultChecked = {numbr}
        onChange={() => {setNumbr((prev) => !(prev))}}
        /><label> Number </label>
        <input className='m-2'
        type="checkbox"
        defaultChecked = {char}
        onChange={() => {setChar((prev) => !(prev))}}
        /><label> Characters </label>
      </div>
    </>
  )
}

export default App
