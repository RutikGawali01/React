import { useState } from 'react'

import './App.css'
import Card from './Components/card'
import Button from './Components/Button';

function App() {

  const [count , updateCount] =  useState(0);

  function handleClick(){
    updateCount(count+1);
  }

  return (
    <div>
      <Button incrementCount = {handleClick} text = "Click  me " >
        <h1>{count}</h1>
      </Button>
        
      
      {/* <Card name = "RUtik GAwali">
        <h1>Hiii I am Rutik</h1>
        <p>  I from india</p>
        <p> i am in pune</p>
      </Card>
      <Card children = "I am chindren of Card components">
         this is overriding above children property
      </Card> */}
    </div>
  )
}

export default App
