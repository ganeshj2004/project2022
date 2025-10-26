import React from 'react';
import { Download, BookOpen, Calculator, Atom } from 'lucide-react';

const Syllabus: React.FC = () => {
  const mathSyllabus = [
    { grade: 'Grade 6', topics: ['Whole Numbers', 'Fractions', 'Decimals', 'Integers', 'Basic Geometry'] },
    { grade: 'Grade 7', topics: ['Integers', 'Fractions & Decimals', 'Data Handling', 'Simple Equations', 'Lines and Angles'] },
    { grade: 'Grade 8', topics: ['Rational Numbers', 'Linear Equations', 'Quadrilaterals', 'Mensuration', 'Algebraic Expressions'] },
    { grade: 'Grade 9', topics: ['Number Systems', 'Polynomials', 'Coordinate Geometry', 'Linear Equations', 'Euclid\'s Geometry'] },
    { grade: 'Grade 10', topics: ['Real Numbers', 'Polynomials', 'Linear Equations', 'Quadratic Equations', 'Trigonometry'] },
    { grade: 'Grade 11', topics: ['Sets', 'Relations & Functions', 'Trigonometry', 'Complex Numbers', 'Linear Inequalities'] },
    { grade: 'Grade 12', topics: ['Relations & Functions', 'Algebra', 'Calculus', 'Vectors', 'Probability'] }
  ];

  const physicsSyllabus = [
    { grade: 'Grade 11', topics: ['Physical World', 'Units & Measurements', 'Motion in Straight Line', 'Motion in Plane', 'Laws of Motion', 'Work, Energy & Power'] },
    { grade: 'Grade 12', topics: ['Electric Charges & Fields', 'Electrostatic Potential', 'Current Electricity', 'Magnetic Effects', 'Electromagnetic Induction', 'Optics'] }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-serif font-bold mb-4">Course Syllabus</h1>
            <p className="text-xl text-green-100">Comprehensive curriculum for Mathematics and Physics</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mathematics Section */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-blue-500 p-3 rounded-xl">
              <Calculator className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-green-800">Mathematics (Grade 6-12)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mathSyllabus.map((grade, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-green-800">{grade.grade}</h3>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-green-800 p-2 rounded-lg transition-colors duration-200">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
                <ul className="space-y-2">
                  {grade.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-center space-x-2 text-gray-600">
                      <BookOpen className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">{topic}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                    Download Complete Syllabus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Physics Section */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-purple-500 p-3 rounded-xl">
              <Atom className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-green-800">Physics (Grade 11-12)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {physicsSyllabus.map((grade, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-green-800">{grade.grade}</h3>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-green-800 p-2 rounded-lg transition-colors duration-200">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
                <ul className="space-y-2">
                  {grade.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-center space-x-2 text-gray-600">
                      <Atom className="h-4 w-4 text-purple-500" />
                      <span className="text-sm">{topic}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                    Download Complete Syllabus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8">
          <div className="text-center text-green-900">
            <h3 className="text-2xl font-bold mb-4">Need Detailed Study Materials?</h3>
            <p className="text-lg mb-6">
              Access comprehensive study guides, practice papers, and additional resources
            </p>
            <button className="bg-green-800 hover:bg-green-700 text-yellow-100 px-8 py-3 rounded-full font-semibold transition-colors duration-200">
              Contact Us for More Resources
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Syllabus;