import AllTask from "../others/AllTask";
import CreateTask from "../others/CreateTask";
import Headers from "../others/Headers";

const AdminDashBoard = () => {
  return (
    <div className="h-screen w-full p-7">
      <Headers />
      <CreateTask/>
      <AllTask/>
      </div>
  );
};

export default AdminDashBoard;
