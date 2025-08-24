import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-6 bg-[#A2AF9B] rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-400 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
            <h4>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm mt-5'>{data.taskDescription}</p>
        <div className='mt-2 flex justify-center mr-5'>
        <button className='rounded bg-[#D6BD98] border border-black px-2 py-1 transition-transform duration-200 hover:scale-105  hover:shadow-md '>Accept</button>
        </div>
      </div>
  )
}

export default NewTask
