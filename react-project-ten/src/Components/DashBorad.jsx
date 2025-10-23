import React from 'react'
import { Outlet } from 'react-router-dom'
const DashBorad = () => {
  return (
    <div>
      Dashaboard page
      <Outlet />
    </div>
  )
}

export default DashBorad
