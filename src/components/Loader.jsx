import React from 'react'
import './loader.css'
const Loader = () => {
  return (
    <div className='flex flex-col items-center mt-7'>
        <div className='spinner'></div>
        <p className='py-auto font-bold text-2xl text-white'>Loading...</p>
    </div>
   
  )
}

export default Loader