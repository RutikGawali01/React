import { useState } from 'react'
import './App.css'
import UserCard from './components/UserCard.jsx';
import rutik from "./assets/rutik.jpeg";

function App() {
  return (
    <div className='container'>
    <UserCard name = "RUTIK" desc = "DEsc1" image = {rutik } style = {{"border-radius":"10px"}}/>
    <UserCard name = "Aditya" desc = "DEsc2 "/>
    <UserCard name = "ABHI" desc = "DEsc 3"/>
    </div>
  )
}

export default App
