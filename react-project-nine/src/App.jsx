import './App.css'
import { createContext, useState} from 'react'
import ChildA from './Components/ChildA'

// step 1 --> create context
const UserContext = createContext();
// step 2 --> wrap all the child inside a provider (only this childs can accesed data from parent provider)
// step3 --> pass the value to the privider
// step 4 --> go inside consumer and counsume the value for in this ex consumer is ChildA chikdB , childC


const ThemeContext = createContext(); 

// parent component (Provider)  -> data send from here
function App() {

    const [user , setUser] = useState({name : "RUTIK"});  
  
    const [theme , setTheme] = useState('light');

  return (
      // multiple context Provoider
       <UserContext.Provider value={user}>
          <ThemeContext.Provider value={{theme,setTheme}}>
          <div id='container' style={{backgroundColor: theme === 'light'?"beige":"black"}}>
            <ChildA> </ChildA>
          </div>
          </ThemeContext.Provider>
       </UserContext.Provider>
      
    // <div>
    //   <ThemeContext.Provider value={{theme, setTheme}}>
    //     <div id='container' style={{backgroundColor: theme === 'light'?"beige":"black"}}>
    //       <ChildA> </ChildA>
    //     </div>
        
    //   </ThemeContext.Provider>
    // </div>


    // <div>
    //  <UserContext.Provider value={user}>
    //      <ChildA></ChildA>
    //  </UserContext.Provider>
    //   {/* with this all child can accessed data from provider bcz 
    //   now  flow look like { Provider -> ChildA --> ChildB --> child C } */} 
    // </div>
  )
}

export default App
export {UserContext}
export {ThemeContext}