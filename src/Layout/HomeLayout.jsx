import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar/Navbar'
import Home from '../components/pages/Home/Home'
import Footer from '../components/Footer/Footer'

function HomeLayout() {
  return (
    <div>
      <Navbar />
   

      <Outlet />
      <Footer/>


    </div>
  )
}

export default HomeLayout
