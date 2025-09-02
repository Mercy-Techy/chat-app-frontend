import { Outlet } from "react-router";
import SideBar from "../components/app/sidebar";

const Dashboard = () => {
  return (
    <div className="h-screen flex w-full">
      <SideBar />
      <div className="px-8 py-16 bg-gray-100 flex-1 min-h-screen">
        vvvv
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
