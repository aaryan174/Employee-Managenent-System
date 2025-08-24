import React, { useContext } from 'react'
import { useCallback } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {

  const [userData, setUserData]= useContext(AuthContext)
  
  return (
    <div className='bg-[#222831] p-5 rounded-xl mt-5 h-48  '>
        <div className='bg-[#366565] mb-2 py-2 px-4  flex justify-between rounded' >
        <h2 className='w-1/5 text-xl font-semibold'> Employee Name</h2>
        <h3 className='w-1/5 text-xl font-semibold'> New Task</h3>
        <h5 className='w-1/5 text-xl font-semibold'>Active Task</h5>
        <h5 className='w-1/5 text-xl font-semibold'>Completed</h5>
        <h5 className='w-1/5 text-xl font-semibold'>Failed</h5>
      </div>
      <div className='h-[80%] overflow-auto text-white text-xl'>
        {userData.map(function(e, idx){
        return  <div key={idx} className='bg-[#183D3D] mb-2 py-2 px-4  flex justify-between rounded' >
        <h2 className='w-1/5 '>{e.firstName}</h2>
        <h3 className='w-1/5 '>{e.taskCount.newTask}</h3>
        <h5 className='w-1/5 '>{e.taskCount.active}</h5>
        <h5 className='w-1/5 '>{e.taskCount.completed}</h5>
        <h5 className='w-1/5 '>{e.taskCount.failed}</h5>
      </div>
      })}
      </div>
    </div>
  )
}

export default AllTask
