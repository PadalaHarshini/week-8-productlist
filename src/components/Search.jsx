import React from 'react'
import { useState } from 'react'
import { useLocation } from 'react-router'

function Search() {
    //   const handleSearch=(e)=>{
    //     navigate('/search',{state:{search:e.target.value}})
    // }
    //add search functionality
    const {state}=useLocation()
  return (
    <div className='text-center text-5xl'>
        <h1>Search Results for: {state.search}</h1>
    </div>
  )

}

export default Search