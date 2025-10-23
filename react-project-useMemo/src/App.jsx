import { useState, useMemo } from 'react'


function App() {
  const [count, setCount] = useState(0);
  const[input , setInput] = useState(0);

  console.log("inside expensive task")


  function expensiveTask(num){
    for(let i = 0 ; i< 1000000000 ; i++) {} 
     // with this loop funnction becomes expensive bcz it is taking too much time 
    return num*2;
  }

  // runs only when input value changes otherwise function will not execute
  // it store value for last input for which function executed
  // at a time it store value for only one input 
 
  let doubleValue = useMemo(() => expensiveTask(input),[input]);
 
  // with this there is no expensive task


  return (
    <div>
      <button onClick={() => setCount(count+1)}>
        Increment
        </button>

      <div>
        Count : {count}
      </div>

      <div>
        double: {doubleValue}
      </div>

      <input type="number"
        placeholder='enter number'
        value={input}
        onChange={(e) => setInput(e.target.value)}

      />

    </div>
  )
}

export default App
