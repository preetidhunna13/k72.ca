import React from 'react'
import k72Video from '../../assets/k72.mp4'

const Video = () => {
  return (
    <div className='h-full w-full'>
        <video className='h-full w-full object-cover' autoPlay loop muted src={k72Video}></video>
    </div>
  )
}

export default Video