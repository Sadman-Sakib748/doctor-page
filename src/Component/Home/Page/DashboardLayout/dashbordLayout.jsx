import { Outdent } from "lucide-react";
import React, { useState } from "react";
import { Outlet, Link } from "react-router"; // Make sure to use react-router-dom

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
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

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen bg-gray-100">
        {/* Top Navbar */}
        <header className="bg-white p-4 shadow flex items-center justify-between">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <button
            className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            onClick={toggleSidebar}
          >
            Toggle Sidebar
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;





// ----------------------------------------
// import { Outdent } from "lucide-react";
// import React, { useState } from "react";
// import { Outlet, Link, useNavigate } from "react-router";

// const DashboardLayout = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const navigate = useNavigate();

//   const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

//   const user = JSON.parse(localStorage.getItem("user")) || null;

//   if (!user) {
//     navigate("/login");
//     return null;
//   }

//   // Sidebar menu based on role
//   const menuItems = user.role === "DOCTOR"
//     ? [
//         { name: "Doctor Dashboard", path: "/dashboard/doctor/dashboard" },
//         { name: "Profile", path: "/dashboard/profile" },
//         { name: "Settings", path: "/dashboard/settings" },
//       ]
//     : [
//         { name: "Find Doctors", path: "/dashboard/patient/dashboard" },
//         { name: "My Appointments", path: "/dashboard/myAppointment" },
//         { name: "Profile", path: "/dashboard/profile" },
//         { name: "Settings", path: "/dashboard/settings" },
//       ];

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-800 text-white transition-all duration-300 ${
//           isSidebarOpen ? "w-64" : "w-16"
//         } min-h-screen`}
//       >
//         <div className="flex items-center justify-between p-4 border-b border-gray-700">
//           <h1 className={`font-bold text-lg ${!isSidebarOpen && "hidden"}`}>
//             Dashboard
//           </h1>
//           <button onClick={toggleSidebar}>
//             <Outdent />
//           </button>
//         </div>

//         <nav className="mt-4">
//           <ul>
//             {menuItems.map((item, idx) => (
//               <li key={idx} className="p-4 hover:bg-gray-700">
//                 <Link to={item.path}>{item.name}</Link>
//               </li>
//             ))}
//             <li className="p-4 hover:bg-gray-700">
//               <button
//                 onClick={() => {
//                   localStorage.clear();
//                   navigate("/login");
//                 }}
//               >
//                 Logout
//               </button>
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="flex-1 flex flex-col min-h-screen bg-gray-100">
//         {/* Top Navbar */}
//         <header className="bg-white p-4 shadow flex items-center justify-between">
//           <h2 className="text-xl font-semibold">Welcome, {user.name}</h2>
//           <button
//             className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
//             onClick={toggleSidebar}
//           >
//             Toggle Sidebar
//           </button>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;
