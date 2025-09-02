import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock, X, RefreshCw } from "lucide-react";

const MyAppointments = () => {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([
        {
            id: 1,
            doctor: {
                name: "Dr. John Doe",
                specialization: "Cardiology",
                photo_url: "/placeholder.png",
            },
            date: "2025-09-05",
            time: "10:30",
            status: "PENDING", // PENDING | COMPLETED | CANCELLED
        },
        {
            id: 2,
            doctor: {
                name: "Dr. Jane Smith",
                specialization: "Dermatology",
                photo_url: "/placeholder.png",
            },
            date: "2025-09-07",
            time: "14:00",
            status: "COMPLETED",
        },
        {
            id: 3,
            doctor: {
                name: "Dr. Emily Johnson",
                specialization: "Pediatrics",
                photo_url: "/placeholder.png",
            },
            date: "2025-09-10",
            time: "09:00",
            status: "CANCELLED",
        },
    ]);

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

    const handleCancel = (id) => {
        setAppointments((prev) =>
            prev.map((apt) =>
                apt.id === id ? { ...apt, status: "CANCELLED" } : apt
            )
        );
    };

    const handleReschedule = (id) => {
        alert("Reschedule functionality not implemented yet!");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <Clock className="h-6 w-6 text-blue-600" /> My Appointments
                </h1>
                <button
                    onClick={() => navigate("/")}
                    className="px-4 py-2 border rounded hover:bg-gray-100 transition"
                >
                    Back
                </button>
            </div>

            {/* Appointments List */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {appointments.map((apt) => (
                    <div
                        key={apt.id}
                        className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-1"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <img
                                src={apt.doctor.photo_url}
                                alt={apt.doctor.name}
                                className="h-16 w-16 rounded-full object-cover border-2 border-blue-200"
                            />
                            <div>
                                <h3 className="font-semibold text-lg">{apt.doctor.name}</h3>
                                <p className="text-sm text-gray-500">{apt.doctor.specialization}</p>
                            </div>
                        </div>
                        <div className="mb-4">
                            <p className="text-gray-700">
                                <span className="font-medium">Date:</span> {apt.date}
                            </p>
                            <p className="text-gray-700">
                                <span className="font-medium">Time:</span> {apt.time}
                            </p>
                        </div>
                        <span
                            className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-4 ${getStatusColor(
                                apt.status
                            )}`}
                        >
                            {apt.status}
                        </span>

                        {apt.status === "PENDING" && (
                            <div className="flex gap-2 mt-2">
                                <button
                                    onClick={() => handleCancel(apt.id)}
                                    className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition flex items-center justify-center gap-1"
                                >
                                    <X className="h-4 w-4" /> Cancel
                                </button>
                                <button
                                    onClick={() => handleReschedule(apt.id)}
                                    className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition flex items-center justify-center gap-1"
                                >
                                    <RefreshCw className="h-4 w-4" /> Reschedule
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyAppointments;
