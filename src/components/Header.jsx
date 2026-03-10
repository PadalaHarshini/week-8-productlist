import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  return (
    <div className='bg-gray-800 p-4 flex items-center justify-between '>
        <img src="https://www.shutterstock.com/image-vector/logo-design-fast-shopping-trolley-260nw-2470341969.jpg" width="100" height="100" className="rounded-full" alt="" />
        <nav >
            <ul className='flex text-white justify-end gap-12 text-3xl'>
                <li>
                    <NavLink to="" className={({ isActive }) => isActive ? "text-amber-400" : ""}>Home</NavLink>
                </li>
                <li><NavLink to="/productlist" className={({ isActive }) => isActive ? "text-amber-400" : ""}>Product-list</NavLink></li>
                <li>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-amber-400" : ""}>contact</NavLink></li>
                {/* <li>
                    <NavLink to="/search" className={({ isActive }) => isActive ? "text-amber-400" : ""}>search</NavLink></li> */}
                    
                
            </ul>
        </nav>
    </div>
  )
}

export default Header