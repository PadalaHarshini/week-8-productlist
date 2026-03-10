import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router'
import Rootlayout from './components/Rootlayout'
import Home from './components/Home'
import Contact from './components/Contact'
import ProductList from './components/ProductList'
import Product from './components/Product'
import Search from './components/Search'


function App() {
  const routeObj=createBrowserRouter(
  [
    {
      path:"/",
      element:<Rootlayout/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"productlist",
          element:<ProductList/>
        },
        {
          path:"contact",
          element:<Contact/>
        },{
          path:"product",
          element:<Product/>
        },
        {
          path:"search",
          element:<Search/>
        }
      ]
    }
  ])
  return <RouterProvider router={routeObj}/>  
}

export default App