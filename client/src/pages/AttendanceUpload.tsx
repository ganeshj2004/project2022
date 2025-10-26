import React, { useState, useEffect } from "react";
import axios from "axios";

interface Student {
  student_id: number;
  first_name: string;
  last_name: string;
  register_no: string;
  class_id: number;
}

interface Class {
  class_id: number;
  class_name: string;
}

const AttendanceUpload: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [attendanceForm, setAttendanceForm] = useState({
    studentId: 0,
    classId: 0,
    attendanceDate: "",
    status: "PRESENT",
    remarks: "",
    markedBy: "",
  });
  const [apiMessage, setApiMessage] = useState("");

  // Fetch students and classes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, classesRes] = await Promise.all([
          axios.get("http://localhost:5000/api/result/students"),
          axios.get("http://localhost:5000/api/result/classes"),
        ]);
        setStudents(studentsRes.data);
        setClasses(classesRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      }
    };
    fetchData();
  }, []);

  // Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "classId") {
      setAttendanceForm({
        ...attendanceForm,
        classId: Number(value),
        studentId: 0, // reset student selection
      });
    } else if (name === "studentId") {
      setAttendanceForm({
        ...attendanceForm,
        studentId: Number(value),
      });
    } else {
      setAttendanceForm({
        ...attendanceForm,
        [name]: value,
      });
    }
  };

  // Submit attendance
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/result/mark",
        attendanceForm
      );
      setApiMessage(res.data[0]?.message || "Attendance marked");

      // Reset form
      setAttendanceForm({
        studentId: 0,
        classId: 0,
        attendanceDate: "",
        status: "PRESENT",
        remarks: "",
        markedBy: "",
      });
    } catch (err) {
      console.error(err);
      setApiMessage("Failed to mark attendance");
    }
  };

  // Filter students based on selected class
  const filteredStudents = students.filter(
    (s) => s.class_id === attendanceForm.classId
  );

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10 mt-6">
      <h2 className="text-3xl font-bold text-green-800 mb-6">
        Upload Attendance
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Class selection */}
          <div>
            <label className="block text-gray-700 mb-1">Class</label>
            <select
              name="classId"
              value={attendanceForm.classId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              required
            >
              <option value={0}>Select Class</option>
              {classes.map((c) => (
                <option key={c.class_id} value={c.class_id}>
                  {c.class_name}
                </option>
              ))}
            </select>
          </div>

          {/* Student selection */}
          <div>
            <label className="block text-gray-700 mb-1">Student</label>
            <select
              name="studentId"
              value={attendanceForm.studentId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              required
              disabled={filteredStudents.length === 0}
            >
              <option value={0}>
                {filteredStudents.length === 0
                  ? "No students available"
                  : "Select Student"}
              </option>
              {filteredStudents.map((s) => (
                <option key={s.student_id} value={s.student_id}>
                  {s.register_no} - {s.first_name} {s.last_name}
                </option>
              ))}
            </select>
          </div>

          {/* Attendance Date */}
          <div>
            <label className="block text-gray-700 mb-1">Date</label>
            <input
              type="date"
              name="attendanceDate"
              value={attendanceForm.attendanceDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Attendance Status */}
          <div>
            <label className="block text-gray-700 mb-1">Status</label>
            <select
              name="status"
              value={attendanceForm.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              required
            >
              <option value="PRESENT">PRESENT</option>
              <option value="ABSENT">ABSENT</option>
            </select>
          </div>

          {/* Marked By */}
          <div>
            <label className="block text-gray-700 mb-1">Marked By</label>
            <input
              type="text"
              name="markedBy"
              value={attendanceForm.markedBy}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Remarks */}
          <div>
            <label className="block text-gray-700 mb-1">Remarks</label>
            <input
              type="text"
              name="remarks"
              value={attendanceForm.remarks}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-green-800 text-yellow-100 py-3 px-6 rounded-lg font-semibold hover:bg-green-700"
        >
          Mark Attendance
        </button>

        {apiMessage && (
          <p className="mt-4 text-green-700 font-semibold">{apiMessage}</p>
        )}
      </form>
    </div>
  );
};

export default AttendanceUpload;
