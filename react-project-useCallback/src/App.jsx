import { useState, useCallback} from 'react'
 
import './App.css'
import ChildComponent from './components/ChildComponent'
import ExpensiveComponent from './components/ExpensiveComponent'
function App() {
  return(
    <div>
        <ExpensiveComponent />
    </div>
  )
}





// example with useCallback eith function 

// function App() {
//   const [count, setCount] = useState(0)

//   // this function re-created with the same logic when re-rendering whole component and at the time of re-rendering 

//   // function handleClick(){
//   //   setCount(count+1);
//   // }

//   // const handleClick = () => {
//   //   setCount(count+1);
//   // }

  

//   // now refernce is freeze / fixed for this function
//   // function re-created when count is  updated 
//   const handleClick = useCallback( () => {
//     setCount(count+1);
//   }, [count]); // here dependency list is must
  

//   return (
//    <div>
//     <div>
//       Count : {count}
//     </div>
//     <br />
//     <br />
//     <div>
//       <button onClick={handleClick}>
//         Increment 
//       </button>
//     </div>
// <br /><br />
//     <div>
//       <ChildComponent 
//         buttonName = "Click me" 
//         handleClick = {handleClick}
//       />

      
//     </div>
//    </div>
//   )
// }

export default App
 