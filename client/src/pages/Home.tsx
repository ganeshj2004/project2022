import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Trophy, Globe, BookOpen, Calculator, Atom, Award, TrendingUp } from 'lucide-react';

const Home: React.FC = () => {
  const stats = [
    { icon: Users, number: '500+', label: 'Students Trained' },
    { icon: Trophy, number: '95%', label: 'Success Rate' },
    { icon: Globe, number: '100%', label: 'Trusted by Gulf Students' },
    { icon: Award, number: '15+', label: 'Years of Excellence' }
  ];

  const subjects = [
    { icon: Calculator, title: 'Mathematics', grades: 'Grade 6-12', color: 'bg-blue-50 text-blue-700' },
    { icon: Atom, title: 'Physics', grades: 'Grade 11-12', color: 'bg-purple-50 text-purple-700' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-yellow-300 rounded-full opacity-15"></div>
          <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-yellow-500 rounded-full opacity-25"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Empowering Students,<br />
              <span className="text-yellow-400">Shaping Futures</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto leading-relaxed">
              Al Kabir OLP - Excellence in Mathematics and Physics Education
            </p>
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-900 px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-green-100 rounded-2xl p-8 shadow-xl">
                <img
                  src="https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg"
                  alt="Students celebrating success"
                  className="w-full h-80 object-cover rounded-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-yellow-400 rounded-2xl p-6 shadow-lg">
                  <TrendingUp className="h-12 w-12 text-green-800" />
                </div>
              </div>
            </div>

            {/* Right - Statistics */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-6">
                Our Track Record of Success
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                With over a decade of excellence in education, Al Kabir OLP has consistently delivered outstanding results and shaped countless successful careers.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="bg-gradient-to-br from-yellow-50 to-green-50 p-6 rounded-xl border border-yellow-200 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="bg-yellow-400 p-2 rounded-lg">
                          <Icon className="h-6 w-6 text-green-800" />
                        </div>
                        <h3 className="text-2xl font-bold text-green-800">{stat.number}</h3>
                      </div>
                      <p className="text-gray-700 font-medium">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-4">
              Our Academic Programs
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive curriculum designed to build strong foundations and achieve academic excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className={`inline-flex p-3 rounded-xl ${subject.color} mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">{subject.title}</h3>
                  <p className="text-gray-600 mb-4">{subject.grades}</p>
                  <Link
                    to="/academic/syllabus"
                    className="inline-flex items-center text-yellow-600 hover:text-yellow-700 font-medium transition-colors"
                  >
                    View Syllabus
                    <BookOpen className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-yellow-400 mb-4">
              Why Choose Al Kabir OLP?
            </h2>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Excellence, innovation, and student success are at the heart of everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Faculty</h3>
              <p className="text-green-100">Experienced educators dedicated to student success</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-xl font-bold mb-3">Proven Results</h3>
              <p className="text-green-100">Consistent track record of academic excellence</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-xl font-bold mb-3">Individual Attention</h3>
              <p className="text-green-100">Personalized learning approach for every student</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-900 mb-4">
            Ready to Excel in Your Studies?
          </h2>
          <p className="text-green-800 text-lg mb-8">
            Join thousands of successful students who chose Al Kabir OLP for their academic journey
          </p>
          <Link
            to="/contact"
            className="inline-block bg-green-800 text-yellow-100 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;