import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Zap, Shield, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="medical-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <Heart className="h-16 w-16 mx-auto mb-6 text-white" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Advanced Carotid Artery
              <span className="block text-blue-200">Segmentation</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Cutting-edge AI-powered medical image analysis using Attention U-Net 
              for precise carotid artery segmentation in ultrasound images.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/segmentation"
                className="bg-white text-medical-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Try Segmentation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/team"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-medical-600 transition-colors"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CarotidAI?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our advanced deep learning model provides accurate, fast, and reliable 
              carotid artery segmentation for medical professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center animate-slide-up">
              <Brain className="h-12 w-12 text-medical-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">AI-Powered</h3>
              <p className="text-gray-600">
                Advanced Attention U-Net architecture trained on medical imaging data 
                for superior segmentation accuracy.
              </p>
            </div>

            <div className="card text-center animate-slide-up" style={{animationDelay: '0.1s'}}>
              <Zap className="h-12 w-12 text-medical-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Fast Processing</h3>
              <p className="text-gray-600">
                Get results in seconds with our optimized inference pipeline. 
                Perfect for clinical workflows and research applications.
              </p>
            </div>

            <div className="card text-center animate-slide-up" style={{animationDelay: '0.2s'}}>
              <Shield className="h-12 w-12 text-medical-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Reliable Results</h3>
              <p className="text-gray-600">
                Consistent and accurate segmentation results with attention mechanisms 
                focusing on relevant anatomical structures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple three-step process for accurate carotid artery segmentation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-medical-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Upload Image</h3>
              <p className="text-gray-600">
                Upload your ultrasound image in PNG, JPG, or JPEG format
              </p>
            </div>

            <div className="text-center">
              <div className="bg-medical-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Processing</h3>
              <p className="text-gray-600">
                Our Attention U-Net model analyzes the image and identifies carotid arteries
              </p>
            </div>

            <div className="text-center">
              <div className="bg-medical-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Results</h3>
              <p className="text-gray-600">
                View the segmentation mask and overlay visualization instantly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-medical-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Advanced Medical AI?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Try our carotid artery segmentation tool and see the power of 
            attention-based deep learning in medical imaging.
          </p>
          <Link
            to="/segmentation"
            className="bg-white text-medical-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center text-lg"
          >
            Start Segmentation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;