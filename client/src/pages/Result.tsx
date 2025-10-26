import React, { useState } from "react";
import { Search, Award, TrendingUp, FileText, Download } from "lucide-react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface SubjectResult {
  subject_name: string;
  max_marks: string;
  marks_obtained: string;
  grade: string;
  remarks: string;
}

interface StudentResult {
  register_no: string;
  student_name: string;
  class_name: string;
  section: string;
  exam_name: string;
  academic_year: string;
  total_marks: string;
  percentage: string;
  grade: string;
  result_status: string;
  published_date: string;
}

const Result: React.FC = () => {
  const [searchForm, setSearchForm] = useState({
    rollNumber: "",
    dateOfBirth: "",
  });
  const [showResult, setShowResult] = useState(false);
  const [studentResult, setStudentResult] = useState<StudentResult | null>(
    null
  );
  const [subjectResults, setSubjectResults] = useState<SubjectResult[]>([]);
  const [error, setError] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchForm({ ...searchForm, [e.target.name]: e.target.value });
  };

  const handleSearchResult = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:5000/api/result/history",
        {
          register_no: searchForm.rollNumber,
          dob: searchForm.dateOfBirth,
        }
      );

      const data = response.data.data;

      if (
        data &&
        data.length >= 2 &&
        data[0].length > 0 &&
        data[1].length > 0
      ) {
        setStudentResult(data[0][0]); // backend should return student result as first array
        setSubjectResults(data[1]); // backend should return subjects as second array
        setShowResult(true);
      } else {
        setError("No results found for this student.");
        setShowResult(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch results. Please check your details.");
      setShowResult(false);
    }
  };

  // Download marksheet as PDF
  const handleDownload = () => {
    if (!studentResult) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Examination Marksheet", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.text(`Name: ${studentResult.student_name}`, 14, 40);
    doc.text(`Roll Number: ${studentResult.register_no}`, 14, 48);
    doc.text(`Class: ${studentResult.class_name}`, 14, 56);
    doc.text(`Section: ${studentResult.section}`, 14, 64);
    doc.text(`Exam: ${studentResult.exam_name}`, 14, 72);
    doc.text(`Academic Year: ${studentResult.academic_year}`, 14, 80);
    doc.text(`Result: ${studentResult.result_status}`, 14, 88);
    doc.text(`Grade: ${studentResult.grade}`, 14, 96);
    doc.text(`Percentage: ${studentResult.percentage}%`, 14, 104);

    // Add subject table
    autoTable(doc, {
      startY: 115,
      head: [["Subject", "Max Marks", "Obtained Marks", "Grade", "Remarks"]],
      body: subjectResults.map((s) => [
        s.subject_name,
        s.max_marks,
        s.marks_obtained,
        s.grade,
        s.remarks || "",
      ]),
    });

    doc.save(`Marksheet_${studentResult.register_no}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">
            Examination Results
          </h1>
          <p className="text-xl text-green-100">
            Check your academic performance and download marksheet
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!showResult ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-green-800" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-green-800 mb-4">
                Student Results Portal
              </h2>
              <p className="text-gray-600">
                Enter your details to view examination results
              </p>
            </div>

            <form onSubmit={handleSearchResult} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Roll Number
                </label>
                <input
                  type="text"
                  name="rollNumber"
                  value={searchForm.rollNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  placeholder="Enter your roll number"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={searchForm.dateOfBirth}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-900 py-3 px-6 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transform hover:scale-105 transition-all duration-300"
              >
                View Results
              </button>

              {error && (
                <p className="text-red-600 text-center mt-6">{error}</p>
              )}
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Result Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-green-800">
                    Examination Result
                  </h2>
                  <p className="text-gray-600 mt-2">
                    {studentResult?.exam_name}
                  </p>
                </div>
                <div className="text-right">
                  <div
                    className={`inline-flex px-4 py-2 rounded-full text-sm font-bold ${
                      studentResult?.result_status === "Pass"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {studentResult?.result_status}
                  </div>
                </div>
              </div>

              {/* Student Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  ["Student Name", studentResult?.student_name],
                  ["Roll Number", studentResult?.register_no],
                  ["Class", studentResult?.class_name],
                  ["Session", studentResult?.academic_year],
                ].map(([label, value], i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                      {label}
                    </h3>
                    <p className="text-lg font-bold text-green-800">{value}</p>
                  </div>
                ))}
              </div>

              {/* Overall Performance */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  [
                    "Overall Percentage",
                    `${studentResult?.percentage}%`,
                    Award,
                    "from-yellow-50 to-yellow-100",
                    "text-yellow-600",
                  ],
                  [
                    "Total Marks",
                    studentResult?.total_marks,
                    TrendingUp,
                    "from-green-50 to-green-100",
                    "text-green-600",
                  ],
                  [
                    "Overall Grade",
                    studentResult?.grade,
                    FileText,
                    "from-blue-50 to-blue-100",
                    "text-blue-600",
                  ],
                ].map(([label, value, Icon, bg, color], i) => (
                  <div
                    key={i}
                    className={`bg-gradient-to-br ${bg} rounded-xl p-6 text-center`}
                  >
                    <Icon className={`h-12 w-12 ${color} mx-auto mb-3`} />
                    <h3 className="text-2xl font-bold text-green-800">
                      {value}
                    </h3>
                    <p className="text-gray-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject-wise Results */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-green-800 mb-6">
                Subject-wise Performance
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 px-4 font-semibold text-gray-700">
                        Subject
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">
                        Total Marks
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">
                        Obtained Marks
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">
                        Percentage
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-gray-700">
                        Grade
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectResults.map((subject, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4 font-medium text-green-800">
                          {subject.subject_name}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {subject.max_marks}
                        </td>
                        <td className="py-4 px-4 text-center font-semibold">
                          {subject.marks_obtained}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {(
                            (Number(subject.marks_obtained) /
                              Number(subject.max_marks)) *
                            100
                          ).toFixed(1)}
                          %
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-bold ${
                              subject.grade === "A+"
                                ? "bg-green-100 text-green-800"
                                : subject.grade === "A"
                                ? "bg-blue-100 text-blue-800"
                                : subject.grade === "B"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {subject.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownload}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-900 py-3 px-8 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Download className="h-5 w-5" />
                <span>Download Marksheet</span>
              </button>
              <button
                onClick={() => {
                  setShowResult(false);
                  setSearchForm({ rollNumber: "", dateOfBirth: "" });
                  setStudentResult(null);
                  setSubjectResults([]);
                  setError("");
                }}
                className="bg-green-800 text-yellow-100 py-3 px-8 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300"
              >
                Search Another Result
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Result;
