
import React, {useContext} from 'react'
//import { UserContext } from '../App'

import ChildC from './ChildC'

const ChildB = () => {
    //const user = useContext(UserContext);
  return (
    <div>
        {/* data is : {user.name} */}
      <ChildC></ChildC>
    </div>
  )
}

export default ChildB
