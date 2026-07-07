import React from 'react'

const navlinks=[
    "Events","Programs","Community","Rankings"
]
const Navbar = () => {

  return (
      <header className='z-50 fixed top-0 left-0 w-full bg-[#111]/90 backdrop-blur'>
    <div className='mx-auto flex max-w-7xl items-center justify-between
    px-6 py-4'>
        <div className='text-white font-bold'>BOTLEAGUE</div>
        <ul className='flex gap-8 text-white'>
        {navlinks.map((item)=>(
            <li
            className='cursor-pointer transition-colors duration-300 hover:text-red-500'
            key={item}>{item}</li>
        ))}
        </ul>
        <div className='flex gap-3'>
        <button className='border rounded border-white px-4 py-2 text-white'>Login</button>
        <button className='bg-red-500 rounded px-4 py-2 transition-all duration-300 hover:bg-red-600 text-white'>Register</button>
        </div>
    </div>
    </header>
  )
}

export default Navbar