import React, { useState } from 'react';
import { Camera, Award, Users, BookOpen, Microscope, Trophy, ChevronLeft, ChevronRight, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { value: 'all', label: 'All Photos', icon: Camera },
    { value: 'classroom', label: 'Classroom', icon: BookOpen },
    { value: 'labs', label: 'Laboratories', icon: Microscope },
    { value: 'events', label: 'Events', icon: Users },
    { value: 'achievements', label: 'Achievements', icon: Trophy }
  ];

  const images = [
    { id: 1, src: 'https://images.pexels.com/photos/5088013/pexels-photo-5088013.jpeg', title: 'Mathematics Class in Session', category: 'classroom', description: 'Students engaging in an interactive mathematics lesson' },
    { id: 2, src: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg', title: 'Student Achievement Ceremony', category: 'achievements', description: 'Celebrating outstanding academic performance' },
    { id: 3, src: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg', title: 'Physics Laboratory', category: 'labs', description: 'Modern physics lab with advanced equipment' },
    { id: 4, src: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg', title: 'Group Study Session', category: 'classroom', description: 'Collaborative learning environment' },
    { id: 5, src: 'https://images.pexels.com/photos/8199562/pexels-photo-8199562.jpeg', title: 'Annual Science Fair', category: 'events', description: 'Students presenting their innovative projects' },
    { id: 6, src: 'https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg', title: 'Chemistry Laboratory', category: 'labs', description: 'Well-equipped chemistry lab for practical learning' },
    { id: 7, src: 'https://images.pexels.com/photos/6146974/pexels-photo-6146974.jpeg', title: 'Mathematics Competition Winners', category: 'achievements', description: 'Regional mathematics olympiad champions' },
    { id: 8, src: 'https://images.pexels.com/photos/5212329/pexels-photo-5212329.jpeg', title: 'Interactive Learning', category: 'classroom', description: 'Technology-enhanced classroom experience' },
    { id: 9, src: 'https://images.pexels.com/photos/8197537/pexels-photo-8197537.jpeg', title: 'Parent-Teacher Meeting', category: 'events', description: 'Building strong school-family partnerships' },
    { id: 10, src: 'https://images.pexels.com/photos/3768126/pexels-photo-3768126.jpeg', title: 'Computer Lab', category: 'labs', description: 'State-of-the-art computer laboratory' },
    { id: 11, src: 'https://images.pexels.com/photos/8197488/pexels-photo-8197488.jpeg', title: 'Excellence Awards', category: 'achievements', description: 'Recognition for outstanding academic achievements' },
    { id: 12, src: 'https://images.pexels.com/photos/5427656/pexels-photo-5427656.jpeg', title: 'Study Groups', category: 'classroom', description: 'Peer learning and collaboration' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(image => image.category === selectedCategory);

  const openModal = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    let nextIndex;
    
    if (direction === 'prev') {
      nextIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredImages[nextIndex].id);
  };

  const selectedImageData = selectedImage ? filteredImages.find(img => img.id === selectedImage) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-800 to-green-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-serif font-bold mb-4">Photo Gallery</h1>
            <p className="text-xl text-green-100">Capturing moments of learning, achievement, and growth</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category.value
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-green-900 shadow-lg transform scale-105'
                      : 'bg-white text-gray-700 hover:bg-yellow-50 hover:text-yellow-700 shadow-md hover:shadow-lg'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => openModal(image.id)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-medium text-sm">{image.title}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-green-800 mb-2 line-clamp-1">{image.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-2">{image.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">No images found</h3>
            <p className="text-gray-500">Try selecting a different category.</p>
          </div>
        )}

        {/* Statistics */}
        <div className="mt-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8">
          <div className="text-center text-green-900">
            <h3 className="text-2xl font-bold mb-6">Our Visual Journey</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white/20 rounded-xl p-4">
                <Camera className="h-8 w-8 mx-auto mb-2" />
                <h4 className="text-2xl font-bold">500+</h4>
                <p className="text-sm">Photos Captured</p>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <Award className="h-8 w-8 mx-auto mb-2" />
                <h4 className="text-2xl font-bold">50+</h4>
                <p className="text-sm">Events Documented</p>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <Users className="h-8 w-8 mx-auto mb-2" />
                <h4 className="text-2xl font-bold">1000+</h4>
                <p className="text-sm">Students Featured</p>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <Trophy className="h-8 w-8 mx-auto mb-2" />
                <h4 className="text-2xl font-bold">100+</h4>
                <p className="text-sm">Achievements Celebrated</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedImage && selectedImageData && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>
            
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors z-10"
            >
              <ChevronLeft className="h-12 w-12" />
            </button>
            
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors z-10"
            >
              <ChevronRight className="h-12 w-12" />
            </button>

            <div className="bg-white rounded-xl overflow-hidden">
              <img
                src={selectedImageData.src}
                alt={selectedImageData.title}
                className="w-full h-96 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-green-800 mb-2">{selectedImageData.title}</h3>
                <p className="text-gray-600">{selectedImageData.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;