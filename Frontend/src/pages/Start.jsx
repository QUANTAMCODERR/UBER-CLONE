import React from 'react'
import bgImage from '../assets/image.png'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
    <div>
      <div
        className="h-screen  bg-cover bg-top  bg-no-repeat bg-center w-full flex justify-between flex-col"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <img
          className="w-24 ml-5"
          src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
          alt=""
        />

        <div className="bg-white pb-5 py-3 px-5">
          <h2 className="text-3xl font-bold">Get Started with Uber</h2>
          <Link to='/login' className="flex items-center justify-center w-full font-bold bg-black text-white py-3 rounded mt-10">
            Continue
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Start
