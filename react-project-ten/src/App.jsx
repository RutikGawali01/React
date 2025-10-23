import { createBrowserRouter , RouterProvider } from "react-router-dom";
import './App.css'
import Home from './Components/Home';
import About from './Components/About';
import DashBoard from './Components/DashBorad';
import Navbar from './Components/Navbar'
import Courses from './Components/Courses'
import MockTest from './Components/MockTests'
import Report from './Components/Report'
import ParamComponent from './Components/ParamComponent';
import NotFound from './Components/NotFound';

const router = createBrowserRouter(

  [
    // home
    {
      path : "/",
      element: <div>
        <Navbar />
        <Home /> 
      </div>
    },
    // about
    {
      path : "/about",
      element: <div>
        <Navbar />
        <About /> 
      </div>
    },
    // dashboard
    {
      path : "/dashboard",
      element: <div>
        <Navbar />
        <DashBoard /> 
      </div>,
      // nested path in dashboard
      children:[
        {
          path: 'courses',
          element: <Courses />
        },
        {
          path: 'mock-tests',
          element:<MockTest />
        },
        {
          path: 'reports',
          element: <Report />
        }


      ]
    },
    // path using useParam 
    {
      path : "/student/:id", // use Param 
      element : 
        <div>
          <Navbar />
          <ParamComponent />
        </div>
    },
    // for any other path expect above paths for those routes show not  found page 
    {
      path:"*",
      element:<NotFound />

    }
  ]

);



function App() {
  
  return (
    <div>
      <RouterProvider router = {router} />
      {/* <Navbar /> */}
    </div>
  )
}

export default App
