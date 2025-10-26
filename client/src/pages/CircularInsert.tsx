import React, { useState } from "react";
import axios from "axios";
import { Upload, Send } from "lucide-react";

const CircularInsert: React.FC = () => {
  const [formData, setFormData] = useState({
    p_title: "",
    p_priority: "MEDIUM",
    p_circular_date: "",
    p_category: "exam",
    p_description: "",
    p_pdf_path: "",
    p_published_on: "",
    p_status: "active",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/result/circular",
        formData
      );
      setMessage(
        response.data[0]?.message || "Circular inserted successfully!"
      );
    } catch (err: any) {
      console.error(err);
      setMessage("Failed to insert circular. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center py-12 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-green-800 mb-8 text-center">
          📰 Add New Circular
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-green-900 font-semibold mb-2">
              Title
            </label>
            <input
              type="text"
              name="p_title"
              value={formData.p_title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-green-900 font-semibold mb-2">
                Priority
              </label>
              <select
                name="p_priority"
                value={formData.p_priority}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-green-900 font-semibold mb-2">
                Category
              </label>
              <select
                name="p_category"
                value={formData.p_category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="exam">Exam</option>
                <option value="fee">Fee</option>
                <option value="academic">Academic</option>
                <option value="facility">Facility</option>
                <option value="event">Event</option>
                <option value="holiday">Holiday</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-green-900 font-semibold mb-2">
                Circular Date
              </label>
              <input
                type="date"
                name="p_circular_date"
                value={formData.p_circular_date}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>
            <div>
              <label className="block text-green-900 font-semibold mb-2">
                Published On
              </label>
              <input
                type="date"
                name="p_published_on"
                value={formData.p_published_on}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-green-900 font-semibold mb-2">
              Description
            </label>
            <textarea
              name="p_description"
              value={formData.p_description}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-green-900 font-semibold mb-2">
              PDF Path
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <Upload className="text-green-700 h-5 w-5 ml-3" />
              <input
                type="text"
                name="p_pdf_path"
                placeholder="e.g. uploads/annual_exam_schedule.pdf"
                value={formData.p_pdf_path}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-green-900 font-semibold mb-2">
              Status
            </label>
            <select
              name="p_status"
              value={formData.p_status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-600 text-yellow-100 font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Saving...</span>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>Submit Circular</span>
              </>
            )}
          </button>
        </form>

        {message && (
          <div
            className={`mt-6 text-center font-semibold ${
              message.includes("successfully")
                ? "text-green-700"
                : "text-red-600"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default CircularInsert;
