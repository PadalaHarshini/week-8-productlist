import React from 'react'
import Header from './Header'
import Footer from './Footer'
import {Outlet} from 'react-router'

function Rootlayout() {
  return (
    <div>
        <Header/>
        <div className='mx-20 min-h-screen'>
            
            <Outlet/>
        </div>
        <Footer/>

    </div>
  )
}

export default Rootlayout