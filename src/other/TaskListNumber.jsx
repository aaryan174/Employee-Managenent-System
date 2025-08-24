import React from 'react'
import AcceptTask from '../components/Tasklist/AcceptTask'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
      <div className=' p-10 rounded-xl w-[45%] bg-[#183D3D]'>
      <h2 className='text-3xl font-semibold'>{data.taskCount.completed}</h2>
      <h3 className='text-xl font-medium'>Completed</h3>
      </div>
      <div className=' p-10 rounded-xl w-[45%] bg-[#5C8374]'>
      <h2 className='text-3xl font-semibold'>{data.taskCount.active}</h2>
      <h3 className='text-xl font-medium'>Active</h3>
      </div>
      <div className=' p-10 rounded-xl w-[45%] bg-[#93B1A6]'>
      <h2 className='text-3xl font-semibold'>{data.taskCount.newTask}</h2>
      <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className=' p-10 rounded-xl w-[45%] bg-[#913e3e]'>
      <h2 className='text-3xl font-semibold'>{data.taskCount.failed}</h2>
      <h3 className='text-xl font-medium text-black'>Failed Task</h3>
      </div>

    </div>
  )
}

export default TaskListNumber
