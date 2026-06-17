import React from 'react'

const Home = ({setPage}) => {
  return (
    <div className="container bg-[#F8F9FB] w-95 md:w-full md:ml-0 ml-4 md:mt-4 mt-2 rounded-2xl h-250">
    <span className='font-bold md:text-3xl text-2xl flex justify-center items-center pt-20'>Todo Home Page</span>
        <span className='md:text-2xl text-xl flex justify-center items-center pt-20 mt-20 md:mt-40'>Click "Get Started" to manage your Tasks</span>
       <div className='flex items-center justify-center pt-10'>
        <button className='bg-[#ffa90a] md:px-18 md:py-8 px-12 py-6 md:text-2xl text-xl font-bold rounded-full hover:bg-[#f7a000] active:bg-[#ff8c00]' onClick={()=>setPage('about')}>Get started</button>
        </div> 
   
    </div>
  )
}

export default Home
