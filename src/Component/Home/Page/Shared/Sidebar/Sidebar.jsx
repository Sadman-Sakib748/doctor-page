import { Outdent } from "lucide-react";
import { Link } from "react-router";

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <aside
      className={`bg-gray-800 text-white transition-all duration-300 ${
        isSidebarOpen ? "w-64" : "w-16"
      } min-h-screen`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h1 className={`font-bold text-lg ${!isSidebarOpen && "hidden"}`}>
          Dashboard
        </h1>
        <button onClick={toggleSidebar}>
          <Outdent />
        </button>
      </div>

      <nav className="mt-4">
        <ul>
          <li className="p-4 hover:bg-gray-700">
            <Link to="/dashboard/patient/dashboard">Appointments</Link>
          </li>
          <li className="p-4 hover:bg-gray-700">
            <Link to="/dashboard/profile">Profile</Link>
          </li>
          <li className="p-4 hover:bg-gray-700">
            <Link to="/dashboard/settings">Settings</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
