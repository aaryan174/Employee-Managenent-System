import React from 'react'
import Header from '../../other/Header'
import TaskListNumber from '../../other/TaskListNumber'
import TaskList from '../Tasklist/TaskList'

const EmployeeDashboard = ({data}) => {
 
  return (
    <div className='p-10 bg-[#040D12] h-screen'>
     <Header data={data} />
     <TaskListNumber data={data}  />
     <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard
