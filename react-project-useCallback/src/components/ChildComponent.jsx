import React from 'react'

// this will execute only if props changes

const ChildComponent = React.memo(
    (props) => {

    console.log("child component got re-renders again")
      return (
        <div>
          <button onClick={props.handleClick}>
            {props.buttonName}
          </button>
        </div>
      )
}
);

export default ChildComponent

// React.memo -> wrap -> component -> component re-render only when value of props changes  otherwise there is no re-renders

// if sending a function , then react.memo will not be able to save from re-rendering 

