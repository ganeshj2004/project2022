import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-800 text-yellow-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Institution Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-yellow-400 mb-4">Al Kabir OLP</h3>
            <p className="text-sm mb-6 leading-relaxed">
              Empowering students with quality education and shaping futures through excellence in Mathematics and Physics education.
            </p>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  123 Education Street<br />
                  Academic District, Gulf Region<br />
                  PIN: 123456
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <p className="text-sm">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <p className="text-sm">info@alkabirolp.edu</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h5 className="text-md font-medium text-yellow-400 mb-3">Office Hours</h5>
              <p className="text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-sm">Saturday: 9:00 AM - 2:00 PM</p>
              <p className="text-sm">Sunday: Closed</p>
            </div>
          </div>

          {/* Quick Links & Social */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 mb-6">
              <a href="/academic/syllabus" className="text-sm hover:text-yellow-400 transition-colors">Syllabus</a>
              <a href="/academic/exam" className="text-sm hover:text-yellow-400 transition-colors">Exams</a>
              <a href="/academic/result" className="text-sm hover:text-yellow-400 transition-colors">Results</a>
              <a href="/circulars" className="text-sm hover:text-yellow-400 transition-colors">Circulars</a>
              <a href="/gallery" className="text-sm hover:text-yellow-400 transition-colors">Gallery</a>
              <a href="/contact" className="text-sm hover:text-yellow-400 transition-colors">Contact</a>
            </div>
            
            <h5 className="text-md font-medium text-yellow-400 mb-3">Follow Us</h5>
            <div className="flex space-x-4">
              <a href="#" className="text-yellow-100 hover:text-yellow-400 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-yellow-100 hover:text-yellow-400 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-yellow-100 hover:text-yellow-400 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-yellow-100 hover:text-yellow-400 transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-yellow-200">
            © 2024 Al Kabir OLP. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-yellow-200 hover:text-yellow-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-yellow-200 hover:text-yellow-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;