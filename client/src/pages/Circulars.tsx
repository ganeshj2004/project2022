import React, { useState, useEffect } from "react";
import { Calendar, Download, FileText, Search, Filter } from "lucide-react";
import axios from "axios";

interface Circular {
  circular_id: number;
  title: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  circular_date: string;
  category: string;
  description: string;
  pdf_path: string;
  published_on: string;
  status: string;
}

const Circulars: React.FC = () => {
  const [circulars, setCirculars] = useState<Circular[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch from backend
  useEffect(() => {
    const fetchCirculars = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/result/circulars"
        );
        setCirculars(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load circulars. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCirculars();
  }, []);

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "exam", label: "Examinations" },
    { value: "fee", label: "Fee Related" },
    { value: "academic", label: "Academic" },
    { value: "facility", label: "Facilities" },
    { value: "event", label: "Events" },
    { value: "holiday", label: "Holidays" },
    { value: "other", label: "Other" },
  ];

  // ✅ Filter circulars by search + category
  const filteredCirculars = circulars.filter((circular) => {
    const matchesSearch =
      circular.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      circular.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || circular.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority.toUpperCase()) {
      case "HIGH":
        return "bg-red-100 text-red-800 border-red-200";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "LOW":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // ✅ Handle PDF download
  const handleDownload = (pdfPath: string, title: string) => {
    // If it's a Google Drive link, open it directly
    if (pdfPath.includes("drive.google.com")) {
      const fileIdMatch = pdfPath.match(/\/d\/(.*?)\//);
      if (fileIdMatch && fileIdMatch[1]) {
        const directLink = `https://drive.google.com/uc?export=download&id=${fileIdMatch[1]}`;
        window.open(directLink, "_blank");
      } else {
        window.open(pdfPath, "_blank");
      }
    } else {
      // Otherwise, assume local server file
      const fileUrl = `http://localhost:5000/${pdfPath}`;
      window.open(fileUrl, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">
            Circulars & Notices
          </h1>
          <p className="text-xl text-green-100">
            Stay informed with the latest updates and announcements
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search circulars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent bg-white min-w-48"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Loading / Error States */}
        {loading ? (
          <p className="text-center text-gray-500 py-8">Loading circulars...</p>
        ) : error ? (
          <p className="text-center text-red-500 py-8">{error}</p>
        ) : (
          <div className="space-y-6">
            {filteredCirculars.map((circular) => (
              <div
                key={circular.circular_id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="bg-yellow-400 p-2 rounded-lg">
                          <FileText className="h-5 w-5 text-green-800" />
                        </div>
                        <h3 className="text-xl font-bold text-green-800">
                          {circular.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(
                            circular.priority
                          )}`}
                        >
                          {circular.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-500 text-sm mb-3">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(circular.circular_date)}</span>
                        <span>•</span>
                        <span className="capitalize">{circular.category}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {circular.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex space-x-3">
                      <button
                        onClick={() =>
                          handleDownload(circular.pdf_path, circular.title)
                        }
                        className="bg-green-50 hover:bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download PDF</span>
                      </button>
                    </div>
                    <span className="text-xs text-gray-400">
                      Published on {formatDate(circular.published_on)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredCirculars.length === 0 && !loading && !error && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              No circulars found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Circulars;
