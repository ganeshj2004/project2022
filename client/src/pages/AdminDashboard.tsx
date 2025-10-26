import React, { useState } from "react";
import CircularInsert from "./CircularInsert";
import ResultUpload from "./ResultUpload";
import AttendanceUpload from "./AttendanceUpload"; // new import
import { LogOut } from "lucide-react";

interface AdminDashboardProps {
  username?: string; // optional prop to show who logged in
  onLogout?: () => void; // function passed from parent to handle logout
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
  username,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<
    "result" | "circular" | "attendance"
  >("result");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 py-10 px-6 flex flex-col items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* 🔹 Header with Admin Info + Logout */}
        <div className="flex justify-between items-center bg-green-800 text-yellow-100 px-6 py-4 border-b border-yellow-400">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold">Admin Dashboard</h2>
            {username && (
              <p className="text-sm text-yellow-200 mt-1">
                Welcome, {username}
              </p>
            )}
          </div>

          <button
            onClick={onLogout}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* 🔹 Tab Navigation */}
        <div className="flex justify-center border-b border-gray-200 bg-green-800">
          <button
            onClick={() => setActiveTab("result")}
            className={`w-1/3 py-4 text-lg font-semibold transition-all duration-300 ${
              activeTab === "result"
                ? "bg-yellow-400 text-green-900"
                : "text-yellow-100 hover:bg-green-700"
            }`}
          >
            🧾 Upload Result
          </button>

          <button
            onClick={() => setActiveTab("circular")}
            className={`w-1/3 py-4 text-lg font-semibold transition-all duration-300 ${
              activeTab === "circular"
                ? "bg-yellow-400 text-green-900"
                : "text-yellow-100 hover:bg-green-700"
            }`}
          >
            📰 Upload Circular
          </button>

          <button
            onClick={() => setActiveTab("attendance")}
            className={`w-1/3 py-4 text-lg font-semibold transition-all duration-300 ${
              activeTab === "attendance"
                ? "bg-yellow-400 text-green-900"
                : "text-yellow-100 hover:bg-green-700"
            }`}
          >
            📅 Upload Attendance
          </button>
        </div>

        {/* 🔹 Page Content */}
        <div className="p-6">
          {activeTab === "result" && <ResultUpload />}
          {activeTab === "circular" && <CircularInsert />}
          {activeTab === "attendance" && <AttendanceUpload />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
