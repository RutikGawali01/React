import { useState } from 'react'
import React from 'react'
import "./Counter.css";
const Counter = () => {
    
    const [count , updateCount] = useState(0);

  return (
    <div className='counter-container'>
      <p id='para'>you have clicked {count} times</p>
      <button id='btn' onClick = {() => {updateCount(count+1)} }> click me</button>
    </div>
  ) 
}

export default Counter
