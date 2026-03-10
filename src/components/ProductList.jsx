import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'


function ProductList() {
    let [products,setproducts]=useState([])
    let [loading,setloading]=useState(false)
    let [error,seterror]=useState(null)
  const [search, setSearch] = useState("")
    const navigate=useNavigate()
    const gotoProduct=(productobj)=>{
        navigate('/product',{state:{Product:productobj}})
    }
    useEffect(()=>{
        const getProducts=async()=>{
  setloading(true)
    try{
    let res=await fetch("https://fakestoreapi.com/products")
    let data=await res.json()
    setproducts(data)
  }
  catch(err)
  {
    seterror(err)
  }
  finally
{
    setloading(false)
}}
getProducts();
},[])
if (loading===true){
    return <p className='text-center text-5xl'>Loading.........</p>

}
if (error!==null){
    return <p>Something went wrong</p>
}
  const filteredProducts = products.filter((productobj) =>
    productobj.title.toLowerCase().includes(search.toLowerCase())
  )


  return (
    <div className='grid grid-cols-4 gap-4'>

      {/* Search Bar */}
      <div className='col-span-4 text-center'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='border-2 border-gray-400 p-2 w-1/2 rounded-lg mt-2.5'
          placeholder=' 🔍Search products...'
        />
      </div>

      {/* No Products Message */}
      {filteredProducts.length === 0 && (
        <div className='col-span-4 text-center'>
          <p className='text-3xl text-red-500'>No products found</p>
        </div>
      )}

      {/* Display Filtered Products */}
      {filteredProducts.map((productobj) => (
        <div
          onClick={() => gotoProduct(productobj)}
          key={productobj.id}
          className='border-amber-50 p-3 bg-purple-50 rounded-lg shadow hover:bg-pink-200 hover:cursor-pointer hover:shadow-2xl'
        >
          <img className='h-40 mx-auto' src={productobj.image} alt={productobj.title} />
          <h3 className='text-2xl font-bold'>{productobj.title}</h3>
          <p className='text-amber-900 font-black text-3xl'>${productobj.price}</p>
        </div>
      ))}

    </div>
  )
}

export default ProductList