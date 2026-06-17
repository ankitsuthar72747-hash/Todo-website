import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
function App() {
  // nav bar color #476BAC 
  const [page, setPage] = useState('home');
  return (
    <>
    <div className='container mx-auto p-0 m-0 w-full h-full'>
    <Navbar page={page} setPage={setPage}/>   
    {page === 'home' && <Home setPage={setPage}/>}  
    {page === 'about' && <About/>}
    </div>
    </>
  )
}

export default App
