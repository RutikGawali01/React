//import React from 'react'
import React, {useState , useEffect} from 'react';
const Loggercomponent = () => {
    const [count , setCount] = useState(0);

    useEffect(() => {
      console.log('Component rendeeeered or count changes:' , count);
    });
    //runs on every render

    

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={()=> setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Loggercomponent
