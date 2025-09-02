import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router"; // fixed import
import axios from "axios";
import {
  Stethoscope,
  LogOut,
  CheckCircle,
  X,
  CalendarDays,
} from "lucide-react";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [updatingId, setUpdatingId] = useState(null);

  const navigate = useNavigate();

  // ✅ Safe JSON parse
  const getUserFromStorage = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      return null;
    }
  };

  const user =
    getUserFromStorage() || {
      name: "John Doe",
      specialization: "Cardiologist",
      role: "DOCTOR",
    };

  useEffect(() => {
    if (!user || user.role !== "DOCTOR") {
      navigate("/login");
      return;
    }
    fetchAppointments();
  }, [statusFilter, dateFilter, currentPage]);

  // 🔹 Fake API using axios (simulate with Promise)
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await new Promise((resolve) =>
        setTimeout(() => {
          resolve({
            data: [
              {
                id: 1,
                patient: { name: "Alice Smith", photo_url: "" },
                date: "2025-09-03T10:30:00Z",
                status: "PENDING",
              },
              {
                id: 2,
                patient: { name: "Bob Johnson", photo_url: "" },
                date: "2025-09-04T14:00:00Z",
                status: "COMPLETED",
              },
              {
                id: 3,
                patient: { name: "Charlie Brown", photo_url: "" },
                date: "2025-09-05T09:00:00Z",
                status: "CANCELLED",
              },
              {
                id: 4,
                patient: { name: "Diana Prince", photo_url: "" },
                date: "2025-09-06T11:00:00Z",
                status: "PENDING",
              },
            ],
          });
        }, 1000)
      );

      setAppointments(response.data);
      setTotalAppointments(response.data.length);
      setTotalPages(1);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = (appointmentId, newStatus) => {
    setUpdatingId(appointmentId);
    setTimeout(() => {
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId ? { ...apt, status: newStatus } : apt
        )
      );
      setUpdatingId(null);
    }, 500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusCounts = () => {
    const pending = appointments.filter((apt) => apt.status === "PENDING").length;
    const completed = appointments.filter((apt) => apt.status === "COMPLETED").length;
    const cancelled = appointments.filter((apt) => apt.status === "CANCELLED").length;
    return { pending, completed, cancelled };
  };

  if (!user) return null;

  const statusCounts = getStatusCounts();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="border-b bg-white p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-100 rounded-full">
              <Stethoscope className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Dr. {user.name}</h1>
              <p className="text-sm text-gray-500">
                {user.specialization} • Doctor Dashboard
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto p-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-sm text-gray-500">Total Appointments</h3>
            <p className="text-2xl font-bold">{totalAppointments}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-sm text-gray-500">Pending</h3>
            <p className="text-2xl font-bold text-yellow-600">
              {statusCounts.pending}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-sm text-gray-500">Completed</h3>
            <p className="text-2xl font-bold text-green-600">
              {statusCounts.completed}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-sm text-gray-500">Cancelled</h3>
            <p className="text-2xl font-bold text-red-600">
              {statusCounts.cancelled}
            </p>
          </div>
        </div>

        {/* Appointments */}
        {loading ? (
          <p>Loading...</p>
        ) : appointments.length === 0 ? (
          <div className="text-center py-12">
            <CalendarDays className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No appointments found</h3>
            <p className="text-gray-500">No appointments available.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={appointment.patient.photo_url || "/placeholder.png"}
                      alt={appointment.patient.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold">
                        {appointment.patient.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {new Date(appointment.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                    {appointment.status === "PENDING" && (
                      <div className="flex gap-2">
                        <button
                          disabled={updatingId === appointment.id}
                          onClick={() =>
                            handleStatusUpdate(appointment.id, "COMPLETED")
                          }
                          className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                        >
                          <CheckCircle className="h-4 w-4" /> Complete
                        </button>
                        <button
                          disabled={updatingId === appointment.id}
                          onClick={() =>
                            handleStatusUpdate(appointment.id, "CANCELLED")
                          }
                          className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                        >
                          <X className="h-4 w-4" /> Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
