import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-6 bg-[#8fbfad] rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-400 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
            <h4>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm mt-5'>{data.taskDecription}</p>
        <div className='mt-2 flex justify-center mr-5'>
            <button className='bg-[#4f7639] py-1 px-2 text-sm rounded transition-transform duration-200 hover:scale-105 hover:shadow-md'>completed!!</button>
        </div>
      </div>
  )
}

export default CompleteTask
