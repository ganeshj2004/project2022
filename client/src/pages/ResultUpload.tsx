import React, { useState, useEffect } from "react";
import axios from "axios";
import { Save, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ResultForm {
  student_id: number;
  exam_id: number;
  total_marks: number;
  percentage: number;
  grade: string;
  result_status: string;
  published_date: string;
  subject_ids: number[];
  marks_obtained: number[];
  grades: string[];
  remarks: string[];
}

interface Student {
  student_id: number;
  first_name: string;
  last_name: string;
  register_no: string;
}

interface Exam {
  exam_id: number;
  exam_name: string;
  academic_year: string;
}

interface Subject {
  subject_id: number;
  subject_name: string;
  max_marks: string;
}

const ResultUpload: React.FC = () => {
  const navigate = useNavigate();
  const adminUser = localStorage.getItem("adminUser");

  const [students, setStudents] = useState<Student[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [apiMessage, setApiMessage] = useState("");

  const [resultForm, setResultForm] = useState<ResultForm>({
    student_id: 0,
    exam_id: 0,
    total_marks: 0,
    percentage: 0,
    grade: "",
    result_status: "",
    published_date: "",
    subject_ids: [],
    marks_obtained: [],
    grades: [],
    remarks: [],
  });

  // Redirect if not logged in
  useEffect(() => {
    if (!adminUser) {
      navigate("/admin/login");
    }
  }, [adminUser, navigate]);

  // Fetch students, exams, and subjects
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, examsRes, subjectsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/result/students"),
          axios.get("http://localhost:5000/api/result/exams"),
          axios.get("http://localhost:5000/api/result/subjects"),
        ]);
        setStudents(studentsRes.data);
        setExams(examsRes.data);
        setSubjects(subjectsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, []);

  const handleResultChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index?: number,
    type?: string
  ) => {
    if (index !== undefined && type) {
      const updatedArray = [...(resultForm as any)[type]];
      updatedArray[index] = e.target.value;
      setResultForm({ ...resultForm, [type]: updatedArray });
    } else {
      setResultForm({ ...resultForm, [e.target.name]: e.target.value });
    }
  };

  const handleAddSubject = () => {
    setResultForm({
      ...resultForm,
      subject_ids: [...resultForm.subject_ids, 0],
      marks_obtained: [...resultForm.marks_obtained, 0],
      grades: [...resultForm.grades, ""],
      remarks: [...resultForm.remarks, ""],
    });
  };

  const handleSubmitResult = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/result/save",
        resultForm
      );
      setApiMessage(response.data.message);
    } catch (err) {
      console.error(err);
      setApiMessage("Failed to save result");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-green-800">
            Upload Student Result
          </h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <form onSubmit={handleSubmitResult} className="space-y-6">
          {/* Student, Exam, Marks, etc. */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Student</label>
              <select
                name="student_id"
                value={resultForm.student_id}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.student_id} value={s.student_id}>
                    {s.register_no} - {s.first_name} {s.last_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Exam</label>
              <select
                name="exam_id"
                value={resultForm.exam_id}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              >
                <option value="">Select Exam</option>
                {exams.map((e) => (
                  <option key={e.exam_id} value={e.exam_id}>
                    {e.exam_name} ({e.academic_year})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Total Marks</label>
              <input
                type="number"
                name="total_marks"
                value={resultForm.total_marks}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Percentage</label>
              <input
                type="number"
                name="percentage"
                value={resultForm.percentage}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Grade</label>
              <input
                type="text"
                name="grade"
                value={resultForm.grade}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Result Status</label>
              <select
                name="result_status"
                value={resultForm.result_status}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              >
                <option value="">Select Status</option>
                <option value="Pass">Pass</option>
                <option value="Fail">Fail</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Published Date</label>
              <input
                type="datetime-local"
                name="published_date"
                value={resultForm.published_date}
                onChange={handleResultChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Subjects Section */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-green-800 mb-3">Subjects</h3>
            {resultForm.subject_ids.map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4"
              >
                <select
                  value={resultForm.subject_ids[index]}
                  onChange={(e) => handleResultChange(e, index, "subject_ids")}
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  required
                >
                  <option value="">Select Subject</option>
                  {subjects.map((subj) => (
                    <option key={subj.subject_id} value={subj.subject_id}>
                      {subj.subject_name} ({subj.max_marks})
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Marks"
                  value={resultForm.marks_obtained[index]}
                  onChange={(e) =>
                    handleResultChange(e, index, "marks_obtained")
                  }
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  required
                />

                <input
                  type="text"
                  placeholder="Grade"
                  value={resultForm.grades[index]}
                  onChange={(e) => handleResultChange(e, index, "grades")}
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  required
                />

                <input
                  type="text"
                  placeholder="Remarks"
                  value={resultForm.remarks[index]}
                  onChange={(e) => handleResultChange(e, index, "remarks")}
                  className="border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddSubject}
              className="flex items-center space-x-2 bg-yellow-400 text-green-900 py-2 px-4 rounded-lg hover:bg-yellow-300 mb-4"
            >
              <Plus className="h-5 w-5" />
              <span>Add Subject</span>
            </button>
          </div>

          <button
            type="submit"
            className="flex items-center space-x-2 bg-green-800 text-yellow-100 py-3 px-6 rounded-lg font-semibold hover:bg-green-700"
          >
            <Save className="h-5 w-5" />
            <span>Submit Result</span>
          </button>
        </form>

        {apiMessage && (
          <p className="mt-4 text-center text-green-700 font-semibold">
            {apiMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default ResultUpload;
