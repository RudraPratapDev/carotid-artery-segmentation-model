import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Heart className="h-6 w-6 text-medical-500" />
            <span className="text-lg font-semibold">CarotidAI</span>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              © 2025 CarotidAI. Advanced Medical Image Segmentation.
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Powered by Attention U-Net Deep Learning
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            Developed for medical research and educational purposes. 
            Always consult healthcare professionals for medical decisions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;