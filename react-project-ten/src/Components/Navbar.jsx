import React from 'react'
import App from '../App';
import { Link ,NavLink} from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (

    <div>
        <ul>
            <li>
                 {/* here  isActive variable is built in present NAvLink and 
                 active-link is user defined class , this is useful for styling when button is active */}
                <NavLink to='/' className={({isActive}) => isActive ? "active-link" : ""}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to='/about' className={({isActive}) => isActive ? "active-link" : ""}>
                    About
                </NavLink>
            </li>
            <li>
                <NavLink to='/dashboard' className={({isActive}) => isActive ? "active-link" : ""}>
                    Dashboard
                </NavLink>
            </li>
        </ul>
    </div>



    // <div>
    //     <ul>
    //         <li>
    //             <Link to='/'>Home</Link>
    //         </li>
    //         <li>
    //             <Link to='/about'>About</Link>
    //         </li>
    //         <li>
    //             <Link to='/dashboard'>Dashboard</Link>
    //         </li>
    //     </ul>
    // </div>




    // here for routing anchror tag is not useful bcz it refreshes whole page again an again 
    // in reaact do  not use anchor tag
    // <div>
    //   <ul>
    //     <li>
    //         <a href="/"> Home </a>
    //     </li>
    //     <li>
    //         <a href="/about"> About </a>
    //     </li>
    //     <li>
    //         <a href="/dashboard"> DashBoard  </a>
    //     </li>
    //   </ul>
    // </div>
  )
}

export default Navbar
