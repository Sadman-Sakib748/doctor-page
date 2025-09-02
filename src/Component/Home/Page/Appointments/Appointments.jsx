import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Calendar,
  Search,
  Filter,
  User,
  LogOut,
  Clock,
} from "lucide-react";

const Appointments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");

  const navigate = useNavigate();
  const user = { name: "John Doe" }; // Simulated user

  const doctors = [
    { id: 1, name: "Dr. John Doe", specialization: "Cardiology", photo_url: "/placeholder.png" },
    { id: 2, name: "Dr. Jane Smith", specialization: "Dermatology", photo_url: "/placeholder.png" },
    { id: 3, name: "Dr. Emily Johnson", specialization: "Pediatrics", photo_url: "/placeholder.png" },
  ];

  const handleBookAppointment = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
  };

  const handleBookingSuccess = () => {
    if (!appointmentDate || !appointmentTime) {
      alert("Please select date and time!");
      return;
    }

    console.log("Booking confirmed:", {
      doctor: selectedDoctor,
      date: appointmentDate,
      time: appointmentTime,
    });

    setShowBookingModal(false);
    setSelectedDoctor(null);
    setAppointmentDate("");
    setAppointmentTime("");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-100 rounded-full">
              <User className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Welcome, {user.name}</h1>
              <p className="text-sm text-gray-500">Patient Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard/myAppointment")}
              className="px-4 py-2 border rounded flex items-center gap-2 hover:bg-gray-100 transition"
            >
              <Clock className="h-4 w-4" /> My Appointments
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                navigate("/login");
              }}
              className="px-4 py-2 border rounded flex items-center gap-2 hover:bg-gray-100 transition"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search + Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Find Your Doctor</h2>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border rounded px-10 py-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Filter */}
            <div className="md:w-64 relative">
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
              >
                <option value="all">All Specializations</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>
              <Filter className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Doctors */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {doctors
            .filter((doctor) =>
              doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .filter(
              (doctor) =>
                selectedSpecialization === "all" ||
                doctor.specialization === selectedSpecialization
            )
            .map((doctor) => (
              <div
                key={doctor.id}
                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={doctor.photo_url || "/placeholder.png"}
                    alt={doctor.name}
                    className="h-16 w-16 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{doctor.name}</h3>
                    <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded-full">
                      {doctor.specialization}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleBookAppointment(doctor)}
                  className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl hover:from-blue-600 hover:to-blue-800 transition flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" /> Book Appointment
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedDoctor && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md transform transition-all duration-300 scale-100">
            <h2 className="text-lg font-semibold mb-4">
              Book Appointment with {selectedDoctor.name}
            </h2>

            {/* Date */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Select Date
              </label>
              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Time */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Select Time
              </label>
              <input
                type="time"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowBookingModal(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleBookingSuccess}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl hover:from-blue-600 hover:to-blue-800 transition"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
