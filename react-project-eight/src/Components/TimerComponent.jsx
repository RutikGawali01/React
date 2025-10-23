// import React from 'react'
import React, { useEffect ,  useState } from 'react'


const TimerComponent = () => {

    const [seconds , setSeconds] = useState(0);

    useEffect(() => {
      const intervalId = setInterval(()=> {
        console.log("setInteval executed ");
        setSeconds(prevSeconds => prevSeconds + 1);
      } , 1000);

      return () => {
        console.log("time to stop") // when component is removed then this line  will execute
        clearInterval(intervalId);
      };
    }, [])
    // it will run only first render    

  return (
    <div>
      <h1>Seconds: {seconds}</h1>
    </div>
  )
}

export default TimerComponent


