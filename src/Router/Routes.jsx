import { createBrowserRouter } from "react-router";
import Home from "../Component/Home/Home";
import Layouts from "../Layout/Layouts";
import LoginPage from "../Component/Home/Page/Shared/LoginPage/LoginPage";
import RegisterPage from "../Component/Home/Page/Shared/RegisterPage/RegisterPage";
import Appointments from "../Component/Home/Page/Appointments/Appointments";

import DoctorDashboard from "../Component/Home/Page/DoctorDashboard/DoctorDashboard";
import MyAppointments from "../Component/Home/Page/MyAppointments/MyAppointments";
import DashboardLayout from "../Component/Home/Page/DashboardLayout/dashbordLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layouts />,
    children: [
      { path: "/", element: <Home /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "patient/dashboard", element: <Appointments /> },
      { path: "doctor/dashboard", element: <DoctorDashboard /> },
      { path: "myAppointment", element: <MyAppointments /> },
      { path: "profile", element: <div>Profile Page</div> },
      { path: "settings", element: <div>Settings Page</div> },
    ],
  },
]);
