 import React from 'react'
 
//  const card = ({name}) => {
//    return (
//      <div>
//        {name}
//      </div>
//    )
//  }
 
// const card = (props) => {
//    return (
//      <div>
//        {props.children}
//      </div>
//    )
//  }
 const card = ({children}) => {
   return (
     <div>
       {children}
     </div>
   )
 }
 export default card
 