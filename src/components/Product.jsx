import React from 'react'
import { useLocation } from 'react-router'
//useLocation is used to get the data which is sent from one component to another component using navigate function
//context-provider  and context-consumer concept in react is used to share the data between the components without using props drilling
function Product() {
    const{state}=useLocation()
    console.log(state?.Product) // this will print the product object which is sent from productlist component to product component using navigate function
  return (
    <div className='flex  '>
        <div className='w-2/5  mt-14'>
            <img src={state?.Product?.image} alt={state?.Product?.title}  />

        </div>
        <div className='w-3/5  mt-14  flex flex-col gap-9'> 
            <p className='self-start text-2xl font-bold bg-amber-200 px-6 py-3 rounded-lg shadow-md'>{state?.Product?.title}</p>
            
            <p className='text-2xl '>{state?.Product?.description}</p>
            <p className='text-3xl text-gray-800 font-bold' >{state?.Product?.category}</p>
<p className='text-amber-900 text-5xl font-bold'>${state?.Product?.price}</p>
<p className='font-bold text-3xl'>{state?.Product?.rating?.rate}⭐</p>
<div className='flex gap-5 mb-9'>
<p className='text-2xl p-1.5 bg-amber-500 shadow-[0_0_20px_rgba(0,0,0,0.4)]'>BuyNow</p>
<p className='text-2xl p-1.5 bg-amber-500 shadow-[0_0_20px_rgba(0,0,0,0.4)]'>Addcart</p>
</div>
        </div>
    </div>
  )
}

export default Product