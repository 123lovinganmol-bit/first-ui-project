import React from 'react'
import Nav from './app/Nav'
import Home from './app/Home'
import About from './app/About'
import Services from './app/Services'
import Contact from './app/Contact'
import Footer from './app/footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Nav/><Home/><Footer/></>
    },
    {
      path: "/About",
      element: <><Nav/><About/><Footer/></>
    },
    {
      path: "/Services",
      element: <><Nav/><Services/><Footer/></>
    },
    {
      path: "/Contact",
      element: <><Nav/><Contact/><Footer/></>
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
      
    </>
  )
}  

export default App
