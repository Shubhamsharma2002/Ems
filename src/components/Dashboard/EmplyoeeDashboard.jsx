import Headers from "../others/Headers"
import TaskListNumber from "../others/TaskListNumber"
import Tasklist from "../Tasklist/Tasklist"

const EmplyoeeDashboard = () => {
  return (
   <div className="p-10 h-screen bg-[#1c1c1c]">
    <Headers/>
    <TaskListNumber/>
    <Tasklist/>
   </div>
  )
}

export default EmplyoeeDashboard