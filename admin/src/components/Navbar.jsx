import React from 'react'
import { assets } from '../assets/assets.js'

const Navbar = ({ setToken }) => {
  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md flex items-center justify-between px-[4%] py-2">
      <img className="w-[max(10%,80px)] rounded-md" src={assets.logo} alt="logo" />

      <h3 className="text-center flex-1 text-lg font-semibold">Admin Pannel</h3>

      <button
        onClick={() => setToken('')}
        className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm"
      >
        Logout
      </button>
    </div>




  )
}

export default Navbar
