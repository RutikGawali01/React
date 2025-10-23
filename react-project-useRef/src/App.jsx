import { useState, useEffect, useRef } from 'react'

import './App.css'

function App(){

  const [time , setTime] = useState(0);

  // here we use useRef bcz after every re-Render it again start from 0
  
  // for persisting value across re-Renders
  let timerRef= useRef(null);

  function startTime(){
     timerRef.current = setInterval( () => {
        setTime(time => time+1)
     }, 1000);
  }

  function stopTime(){
    clearInterval(timerRef.current);
    timerRef.current = null; // no re-Render with this 
  }

  function resetTimer(){
    stopTime();
    setTime(0);
  }


  return(
    <div>
      <h1>StopWatch : {time} seconds</h1>
      <button onClick={startTime}>Start</button>
      <br />
      <br />


      <button onClick={stopTime}>stop</button>
      <br /><br />

      <button onClick={resetTimer}>Reset</button>
    </div>
  )
}


// useRef use for persist val of vaariable and then useRef for accessing DOM element

// function App() {
//   const [count, setCount] = useState(0)

//   //let val = 1;
//   let val = useRef(0);
//   // creating refernce of btn
//   let btnref = useRef();

//   function handleClick(){
//     // current is built-in field present to access value 
//     // with this value updates after re-Renders
//     // value persist
//     val.current = val.current +1;
//     console.log("Value of val : ", val.current);

//     //val = val + 1;
//     // value do not persist for this we use useRef
//     // here value still  rermains  same bcz when Re-renders it again initializes with 1
//     //console.log("VAlue of val : " , val);
//     setCount(count+1);
//   }

//   // it runs on every render
//   useEffect(() => {
//     console.log("Mai firse render hogya hu")
//   })

//   function changeColor(){
//     btnref.current.style.backgroundColor = "red";
//   }

//   return (

//     // <div>
//     //   <button
//     //   ref={btnref} 
//     //   onClick={handleClick}>
//     //     Increment</button>
//     //   <br />
//     //   <div>
//     //     Count : {count}
//     //   </div>
//     //   <br />
//     //   <button onClick={changeColor}>Change color of 1st btn </button>
//     // </div>

//   )
// }

export default App
