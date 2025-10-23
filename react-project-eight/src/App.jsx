import { useEffect ,  useState } from 'react'

import './App.css'
import Loggercomponent from './Components/Loggercomponent';
import TimerComponent from './Components/TimerComponent';
import DataFetcher from './Components/DataFetcher';
import ResizeComponent from './Components/ResizeComponent';
import MultiEffectComponent from './Components/MultiEffectComponent';


function App() {

  //const [count , setCount] = useState(0);
  //const [total , updateTotal] = useState(1);
  
  //first --> side-effect function ( fectch api , alert , console)
  // second --> clean-up function (memory leak , event listener ,   ) 
  // third --> coma separate 
  // useEffect(() => {
  //   first
  
  //   return () => {
  //     second
  //   }
  // }, [third])


  //variation 1 
  // run on every render
  // useEffect(() => {
  //   alert("i will  run on each render");
  // })

  //variation 2 --> run on 1st render 
  //  useEffect(() => {
  //    alert("i will run on 1st render");
  //  }, [])
   
  // variation  3
  // we got alert initially bcz of count is 0 initially and this consired as count updated
  // useEffect(() => {
  //   alert("I will run every time when count is updated");
  // }, [count])
  //alert will pop up  after count uppdation and but before render 
  
  // variation 4 --> multiple dependencies
  // useEffect(() => {
  //   alert("i will run every time when count / total is updated")
  // }, [count, total])

  //variation 5  --> adding cleanup function 

  // useEffect(() => {
  //   alert("count is updated")
  
  //   return () => {
  //     alert("count is unmounted from  UI")
  //   }
  // }, [count])
  
  


  // function handleClick(){
  //   setCount(count+1);
  // }
   
  // function handleClickTotal(){
  //   updateTotal(total+1);
  // }
  

  return (
    <div>
      {/* <Loggercomponent /> */}

      {/* <TimerComponent></TimerComponent> */}\

      {/* <DataFetcher></DataFetcher> */}

      {/* <ResizeComponent></ResizeComponent> */}

      <MultiEffectComponent></MultiEffectComponent>







      {/* on  click button  page renders again so alert will pop up on each renders 
      <button onClick={handleClick}>
      update count 
      </button>
      <br />
      Count is : {count}
      <br />

      <button onClick={handleClickTotal}>
        update Total 
      </button>
      <br />
      total is : {total} */}




    </div>
  )
}

export default App
 