import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  function handleClick(){
    alert("I got Cliked")
  }

  function handleMouseOver(){
    alert("you hoveres on para ");
  }


  function handleInputChange(e){
    //console.log("value changed in input");
    console.log("value till now is " , e.target.value);
  }
  function handlesubmit(e){
    e.preventDefault();  // no refresh , no reaload
    // i am writing my custom behaviuour for submit
    alert("form submitedd");
  }

  return (
    <div>

      {/* this is immediaate invocation  */}
      {/* runs immediately when react the components 
      alert pops up without clicking  */}
      {/* <button onClick={alert("button clicked hua hai")}>
        Click me 
      </button> */}

         {/* this works fine without invocat ion  */}
      <button onClick={() => alert("button clicked hua hai")}>
        Click me 
      </button>
    



      {/* <form action="" onSubmit={handlesubmit}>
        <input type="text" onChange={handleInputChange}/>
        <button type='submit'>Submit</button>
      </form> */}



      {/* <button onClick={handleClick}>
        Click me 
      </button>

      <p onMouseOver={handleMouseOver} style={{border: '1px solid black'}}>
        i am para
      </p> */}
    </div>
  )
}

export default App
