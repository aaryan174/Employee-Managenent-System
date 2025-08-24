import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <>
   <div className='h-full flex-shrink-0 w-[300px] p-6 bg-[#D6BD98] rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-400 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
            <h4>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm mt-5'>{data.taskDescription}</p>
         <div className='flex justify-between mt-4'>
       <button className="bg-[#4f7639] py-1 px-2 text-sm rounded transition-transform duration-200 hover:scale-105 hover:shadow-md">
           Mark as Completed
      </button>

      <button className="bg-red-500 py-1 px-2 text-sm rounded transition-transform duration-200 hover:scale-105 hover:shadow-md">
      Mark as Failed
       </button>

      </div>
      </div>
     
      
      </>
  )
}

export default AcceptTask
