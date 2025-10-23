import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LogOutBtn from './Components/LogOutBtn.jsx';
import LoginBtn from './Components/LoginBtn.jsx';


function App() {

  const[isLoggedIn , setLoggedIn] = useState(false); 

  // return using if-else
  // if(isLoggedIn){
  //   return (
  //     <LogOutBtn>LogOut</LogOutBtn>
  //   )
  // }else{
  //   return (
  //     <LoginBtn>LogIn</LoginBtn>
  //   )
  // }

  // return using ternary oper
  // return  (
  //   <div>
  //     {isLoggedIn ?<LogOutBtn /> :< LoginBtn />}
  //   </div>
  // )

  // using logical operator

  // early return 
  if(!isLoggedIn){
    return (
      <LoginBtn />
    )
  }
  return (
    <div>
      <h1>Helloo User 1  and welcome </h1>
      <div>
        {/* if true render logout component otherwise nothing */}
        {isLoggedIn && <LogOutBtn />} 
      </div>
    </div>
  )

  
  
}

export default App
