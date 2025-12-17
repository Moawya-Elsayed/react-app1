import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home/Home'
import Footer from './components/Footer/Footer'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import MyNavbar from './components/MyNavbar/MyNavbar'
import Portfolio from './components/Portfolio/Portfolio'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import NotFound from './components/NotFound/NotFound'


const router = createBrowserRouter( [
  {path:""   ,  element: <Layout/> , children : [
    {index : true  , element: <Home/>}  ,
    {path:"about"  , element: <About/>}  ,
    {path:"portfolio"  , element: <Portfolio/>}  ,
      {path:"contact"  , element: <Contact/>}  ,
      {path:"*"  , element: <NotFound/>}  
  ]}
])
function App() {
  const [count, setCHount] = useState(0)

  return (
    <>
      <RouterProvider router={router} ></RouterProvider>
    
    </>
  )
}

export default App
