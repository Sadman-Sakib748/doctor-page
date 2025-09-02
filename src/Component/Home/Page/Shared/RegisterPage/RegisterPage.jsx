import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Stethoscope, Loader2, User, UserCheck } from "lucide-react";

const specializations = [
    "Cardiologist",
    "Dentist",
    "Neurologist",
    "Orthopedic",
    "Pediatrician",
    "Psychiatrist",
    "Dermatologist",
    "Gynecologist",
    "Ophthalmologist",
    "ENT",
];

const RegisterPage = () => {
    const [activeTab, setActiveTab] = useState("patient");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate(); // Use React Router v6 navigate hook

    // Patient form state
    const [patientData, setPatientData] = useState({
        name: "",
        email: "",
        password: "",
        photo_url: "",
    });

    // Doctor form state
    const [doctorData, setDoctorData] = useState({
        name: "",
        email: "",
        password: "",
        specialization: "",
        photo_url: "",
    });

    const handlePatientSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch("https://appointment-manager-node.onrender.com/api/v1/auth/register/patient", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(patientData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Registration successful! Please login to continue.");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                setError(data.message || "Registration failed");
            }
        } catch (err) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDoctorSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch("https://appointment-manager-node.onrender.com/api/v1/auth/register/doctor", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(doctorData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Registration successful! Please login to continue.");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                setError(data.message || "Registration failed");
            }
        } catch (err) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-blue-100 rounded-full">
                            <Stethoscope className="h-8 w-8 text-blue-500" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-semibold">Create Account</h2>
                    <p className="text-gray-500">Join our healthcare platform today</p>
                </div>

                <div className="mb-4 flex justify-center space-x-4">
                    <button
                        onClick={() => setActiveTab("patient")}
                        className={`px-4 py-2 w-full text-center ${activeTab === "patient" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
                    >
                        <User className="inline-block mr-2" />
                        Patient
                    </button>
                    <button
                        onClick={() => setActiveTab("doctor")}
                        className={`px-4 py-2 w-full text-center ${activeTab === "doctor" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
                    >
                        <UserCheck className="inline-block mr-2" />
                        Doctor
                    </button>
                </div>

                {activeTab === "patient" && (
                    <form onSubmit={handlePatientSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="patient-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                id="patient-name"
                                placeholder="Enter your full name"
                                value={patientData.name}
                                onChange={(e) => setPatientData({ ...patientData, name: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="patient-email" className="block text-sm font-medium text-gray-700">Email</label>
                            <input
                                id="patient-email"
                                type="email"
                                placeholder="Enter your email"
                                value={patientData.email}
                                onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="patient-password" className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                id="patient-password"
                                type="password"
                                placeholder="Create a password"
                                value={patientData.password}
                                onChange={(e) => setPatientData({ ...patientData, password: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="patient-photo" className="block text-sm font-medium text-gray-700">Photo URL (Optional)</label>
                            <input
                                id="patient-photo"
                                type="url"
                                placeholder="Enter photo URL"
                                value={patientData.photo_url}
                                onChange={(e) => setPatientData({ ...patientData, photo_url: e.target.value })}
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-4 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={loading}
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Register as Patient
                        </button>
                    </form>
                )}

                {activeTab === "doctor" && (
                    <form onSubmit={handleDoctorSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="doctor-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                id="doctor-name"
                                placeholder="Enter your full name"
                                value={doctorData.name}
                                onChange={(e) => setDoctorData({ ...doctorData, name: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="doctor-email" className="block text-sm font-medium text-gray-700">Email</label>
                            <input
                                id="doctor-email"
                                type="email"
                                placeholder="Enter your email"
                                value={doctorData.email}
                                onChange={(e) => setDoctorData({ ...doctorData, email: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="doctor-password" className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                id="doctor-password"
                                type="password"
                                placeholder="Create a password"
                                value={doctorData.password}
                                onChange={(e) => setDoctorData({ ...doctorData, password: e.target.value })}
                                required
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="specialization" className="block text-sm font-medium text-gray-700">Specialization</label>
                            <select
                                id="specialization"
                                value={doctorData.specialization}
                                onChange={(e) => setDoctorData({ ...doctorData, specialization: e.target.value })}
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="">Select your specialization</option>
                                {specializations.map((spec) => (
                                    <option key={spec} value={spec}>
                                        {spec}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="doctor-photo" className="block text-sm font-medium text-gray-700">Photo URL (Optional)</label>
                            <input
                                id="doctor-photo"
                                type="url"
                                placeholder="Enter photo URL"
                                value={doctorData.photo_url}
                                onChange={(e) => setDoctorData({ ...doctorData, photo_url: e.target.value })}
                                className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-4 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={loading}
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Register as Doctor
                        </button>
                    </form>
                )}

                {error && (
                    <div className="text-sm text-red-500 mt-4">{error}</div>
                )}

                {success && (
                    <div className="text-sm text-green-500 mt-4">{success}</div>
                )}

                <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link to="/login" className="text-blue-500 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
