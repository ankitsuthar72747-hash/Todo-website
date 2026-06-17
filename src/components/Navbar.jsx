import React from 'react'

const Navbar = ({setPage}) => {
  return (
    <div className='bg-[#6366F1] md:w-full w-95 md:ml-0 ml-4 flex py-4 justify-between mx-auto text-white rounded-2xl mt-2 md:ml -0 '>
      <span className='font-bold md:mx-8 md:pl-0 pl-2 mx-2 md:text-3xl text-xl'>Todo Web</span>
      <ul className="flex gap-5 md:mx-8 md:mt-0 mt-1 mr-4 md:font-semibold text-sm md:text-2xl">
        <li className='hover:text-white/70 hover:scale-105  cursor-pointer transition-all' onClick={
          ()=>setPage('home')}>Home</li>
        <li className='hover:text-white/70 hover:scale-105 cursor-pointer transition-all' onClick={()=>setPage('about')}>About Task</li>
      </ul>
    </div>
  )
}

export default Navbar
