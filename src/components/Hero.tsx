import React from 'react'
import hero from "../assets/images/hero.png"

const Hero = () => {
  return (
    <section
    className='relative h-screen bg-cover bg-center'
    style={{backgroundImage:`url(${hero})`}}
    >
    <div className='absolute inset-0 bg-black/50'></div>
    <div className='relative z-10 mx-auto flex h-full max-w-7xl
    items-center px-6'>
      <div className='flex flex-col items-start'>
    <h1 className="max-w-3xl text-5xl font-extrabold michroma-regular uppercase leading-tight tracking-wide text-white">India's Ultimate Robotics Arena</h1>
<p className="mt-6 max-w-xl text-lg pl-14 leading-8 text-gray-300 md:text-xl">
  Build. Compete. Rank. The National <br />
  Ecosystem for Robotics Arena
</p>
    <div className="mt-8 flex flex-col gap-4 sm:flex-row pl-14">
    <button className='rounded bg-red-500 px-6 py-3 font-semibold uppercase'>Create Account</button>
    <button className='text-white px-6 py-3 rounded border-white border
    hover:bg-white hover:text-black transition duration-300
    '>Explore Events</button>
    </div>
      </div>
    </div>
    </section>
  )
}

export default Hero