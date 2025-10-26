import React from 'react';
import { Award, Users, Target, BookOpen, Clock, Star } from 'lucide-react';

const About: React.FC = () => {
  const milestones = [
    { year: '2009', event: 'Al Kabir OLP Foundation Established' },
    { year: '2012', event: 'Expanded to Physics Education' },
    { year: '2015', event: 'Reached 100+ Students Milestone' },
    { year: '2018', event: 'Achieved 95% Success Rate' },
    { year: '2021', event: 'Digital Learning Platform Launch' },
    { year: '2024', event: '500+ Students Trained Successfully' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for the highest standards in education and student achievement.'
    },
    {
      icon: Users,
      title: 'Student-Centric',
      description: 'Every decision we make is focused on student success and growth.'
    },
    {
      icon: BookOpen,
      title: 'Innovation',
      description: 'We continuously evolve our teaching methods to enhance learning outcomes.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About Al Kabir OLP</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Dedicated to educational excellence and shaping the future of Mathematics and Physics education since 2009
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-green-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009, Al Kabir OLP began with a simple yet powerful vision: to provide exceptional education in Mathematics and Physics that empowers students to achieve their highest potential.
                </p>
                <p>
                  What started as a small tutoring center has grown into a renowned educational institution, trusted by families across the Gulf region. Our commitment to excellence has remained unwavering throughout our journey.
                </p>
                <p>
                  Today, we proudly serve over 500 students, maintaining our reputation for academic excellence with a 95% success rate. Our graduates have gone on to excel in prestigious universities and successful careers worldwide.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-green-100 rounded-2xl p-8">
                <img
                  src="https://images.pexels.com/photos/5088013/pexels-photo-5088013.jpeg"
                  alt="Students in classroom"
                  className="w-full h-80 object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 p-6 rounded-2xl shadow-lg">
                <Award className="h-12 w-12 text-green-800" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide world-class education in Mathematics and Physics, fostering critical thinking, 
                problem-solving skills, and academic excellence that prepares students for success in 
                higher education and beyond.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Star className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading educational institution in the region, recognized for our innovative 
                teaching methods, exceptional student outcomes, and commitment to nurturing the next 
                generation of scientific minds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-green-800 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Icon className="h-10 w-10 text-green-800" />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-yellow-400 mb-4">Our Journey</h2>
            <p className="text-green-100 text-lg">
              Key milestones in our educational excellence journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="bg-green-700 rounded-xl p-6 hover:bg-green-600 transition-colors duration-300">
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-400 text-green-800 w-12 h-12 rounded-full flex items-center justify-center font-bold">
                    {milestone.year}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-green-100">{milestone.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-green-800 mb-4">Expert Faculty</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our dedicated team of experienced educators brings years of expertise and passion for teaching
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-bold text-green-800 mb-2">15+</h3>
              <p className="text-gray-600">Expert Teachers</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-bold text-green-800 mb-2">10+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-bold text-green-800 mb-2">2</h3>
              <p className="text-gray-600">Specialized Subjects</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-800" />
              </div>
              <h3 className="text-lg font-bold text-green-800 mb-2">100+</h3>
              <p className="text-gray-600">Awards Won</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;