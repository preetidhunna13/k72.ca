import React from 'react'

const ProjectCard = (props) => {
  return (
    <>
        <div className='w-1/2 group transition-all relative rounded-none h-full hover:rounded-[60px] overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.image1}></img>
            <div className="opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 h-full w-full bg-black/10">
                <h2 className='uppercase text-6xl font-[font2] border-2 pt-1 px-4 text-white border-white rounded-full'>Voir le projet</h2>
            </div>
        </div>
        <div className='w-1/2 group transition-all relative rounded-none h-full hover:rounded-[60px] overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.image2}></img>
            <div className="opacity-0 transition-all group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 h-full w-full bg-black/10">
                <h2 className='uppercase text-6xl font-[font2] border-2 pt-1 px-4 text-white border-white rounded-full'>Voir le projet</h2>
            </div>
        </div>
    </>
  )
}

export default ProjectCard