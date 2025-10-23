import React from 'react'
import './UserCard.css'

import profile from '../assets/profile.jpg'
const UserCard = (props) => {
  return (
    <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
        <img id='user-img' src= {props.image} alt={props.name}></img>
        <p id='user-desc'> Description of User <br></br> {props.desc}</p>
    </div>
  )
}

export default UserCard
