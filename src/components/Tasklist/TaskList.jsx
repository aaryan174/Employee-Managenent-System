import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
    <div id='TaskList' className='w-full overflow-x-auto flex items-center justify-start py-5 flex-nowrap gap-5 mt-10 h-[55%]'>
      {data.tasks.map((e, idx) => {
        const taskComponents = [];
        if (e.newTask) {
          taskComponents.push(<NewTask key={`new-${idx}`} data={e} />);
        }
        if (e.active) {
          taskComponents.push(<AcceptTask key={`active-${idx}`} data={e} />);
        }
        if (e.completed) {
          taskComponents.push(<CompleteTask key={`complete-${idx}`} data={e} />);
        }
        if (e.failed) {
          taskComponents.push(<FailedTask key={`failed-${idx}`} data={e} />);
        }
        return taskComponents;
      })}
    </div>
  )
}

export default TaskList