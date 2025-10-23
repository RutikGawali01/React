import React, {useContext} from 'react'
import { UserContext } from '../App'
import { ThemeContext } from '../App'
const ChildC = () => {
    const user = useContext(UserContext);// consume data from provider
  
    const {theme , setTheme} = useContext(ThemeContext);

    // toggle theme 
    function handleClick(){
        if(theme === 'light')
            setTheme('dark')
        else
            setTheme('light')
    }
    return (
    <div>
        <button onClick={handleClick}>
            Change Theme
        </button>
        data : {user.name}
        {/* theme is: {theme} */}
    </div>


    // <div>
    //   data : {user.name}
    // </div>
  ) 
}

export default ChildC
