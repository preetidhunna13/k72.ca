import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='text-white font-[font2] flex items-center justify-center gap-6 -mb-3'>
        <div className='flex items-center leading-[5vw] hover:border-[#D3FD50] uppercase border-3 border-white rounded-[20vw] px-10'>
            <Link to='/projects' className='text-[6.5vw] hover:text-[#D3FD50] pt-3'>Projets</Link>
        </div>
        <div className='flex items-center leading-[5vw] hover:border-[#D3FD50] uppercase border-3 border-white rounded-[20vw] px-10'>
            <Link to='/agence' className='text-[6.5vw] hover:text-[#D3FD50] pt-3'>Agence</Link>
        </div>
    </div>
  )
}

export default HomeBottomText