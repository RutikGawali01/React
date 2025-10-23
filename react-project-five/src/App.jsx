import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card'

// parent component
function App() {
  //create state
  //  manage state 
  // change state
  // and Sync state in every child

  const [name , setName] = useState('');



  return (
    <div>
      <Card title = "card 1" name = {name}  setName = {setName}/>
      {/* <p>i am inside parent compomemt  and value of name is {name}</p> */}
      <Card title = "card 2" name = {name}  setName = {setName}/>
    </div>
  )
}

export default App
