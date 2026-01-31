import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setcounter] = useState(1)

// let counter = 15; 

const addValue = () => {
  console.log("clicked", counter)
  if(counter<20){
    counter = counter + 1
    setcounter(counter)
  } else {
    console.log("can not add more value")
  }
}
const removeValue = () => {
  console.log("clicked", counter)
  if(counter>0){
    counter = counter - 1
    setcounter(counter)
  }else{
    console.log("can not remove more value")
  }
}

  return (
    <>
    <div><h1>Counter {counter} </h1></div>

    <button onClick = {addValue} ><h2>Add value</h2></button>
    <br/>
    <button  onClick= {removeValue}><h2>Remove value</h2></button>

    </>
  )
}

export default App
