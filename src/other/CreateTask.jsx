import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthProvider'

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [taskAssign, setTaskAssign] = useState('')
  const [taskCategory, setTaskCategory] = useState('')
  const [taskDescription, setTaskDescription] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    const createdTask = {
      taskTitle,
      taskDescription,
      taskDate,
      taskCategory,
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }

    // Clone userData to avoid direct mutation
    const updatedData = userData.map((elem) => {
      if (taskAssign === elem.firstName) {
        return {
          ...elem,
          tasks: [...elem.tasks, createdTask],
          taskCount: {
            ...elem.taskCount,
            newTask: elem.taskCount.newTask + 1
          }
        }
      }
      return elem
    })

    setUserData(updatedData)
    localStorage.setItem('employees', JSON.stringify(updatedData))

    setTaskTitle('')
    setTaskCategory('')
    setTaskAssign('')
    setTaskDate('')
    setTaskDescription('')
  }

  return (
    <div className='bg-[#222831] px-3 py-4 mt-5 rounded-xl'>
      <h1 className='flex justify-center text-3xl font-bold text-white'>Admin Dashboard</h1>
      <form onSubmit={submitHandler} className='flex flex-wrap items-start w-full justify-between mt-10'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 font-bold'>Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 text-white'
              type="text"
              placeholder='Enter Your Task Title'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 font-bold'>Date</h3>
            <input
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 text-white'
              type="date"
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 font-bold'>Assign TO</h3>
            <input
              value={taskAssign}
              onChange={(e) => setTaskAssign(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 text-white'
              type="text"
              placeholder='Employee Name'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 font-bold'>Category</h3>
            <input
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 text-white'
              type="text"
              placeholder='Design, Dev, Office etc.'
            />
          </div>
        </div>

        <div className='w-2/5 flex flex-col items-start'>
          <h3 className='text-sm text-gray-300 mb-0.5 font-bold'>Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] mb-4 border-gray-400 text-white'
            rows='10'
            cols='30'
          ></textarea>
          <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full font-semibold'>Create Task</button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask