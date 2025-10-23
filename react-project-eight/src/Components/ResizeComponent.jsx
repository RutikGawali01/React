import React , { useState , useEffect } from 'react';


const ResizeComponent = () => {
  const [windowWidth , setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    console.log("Event listener added")
    window.addEventListener('resize', handleResize);
    return () => {
      console.log("event listener removed")
      window.removeEventListener('resize' ,  handleResize);
    };
  }, [])
  // it will run on 1st render

  return (
    <div>
      <h1>Window Width : {windowWidth}px</h1>
    </div>
  );
}

export default ResizeComponent
