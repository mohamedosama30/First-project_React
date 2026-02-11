import Home from './Home/Home'
import Navbar from './Navbar'
import Footr from './Footr'

import { createBrowserRouter,
   createRoutesFromElements, 
   Outlet,
   Route,
    RouterProvider } 
    
from 'react-router'
import Signin from './Signin'
import Shop from './Shop/Shop'
import Blog from './Blog/Blog'
import Atboite from './About/Atboite'
import Contact from './Contact/Contact'
import Card from './Card/Card'
import Prodact from './Prodact/Prodact'





const Layout = () => {
return(
  <>

  <Navbar />
  <Outlet />
  <Footr />

  </>

)}





const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route >

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path='blog' element={<Blog />} />
          <Route path='atboite' element={<Atboite />} />
          <Route path='contact' element={<Contact />} />
          <Route path='card' element={<Card />} />
          <Route path='prodact' element={<Prodact />} />
    
        </Route>

        <Route path='signin' element={<Signin />} />
     
      </Route>


  ))

  return (
    <div>
      <RouterProvider router={router} />

    </div>
  )
}

export default App