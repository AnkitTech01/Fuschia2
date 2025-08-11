import React from 'react';
import { CheckCircle, Award, Heart, Shield } from 'lucide-react';

const WhyFuschia = () => {
  const features = [
    {
      icon: <Award className="text-rose-500" size={24} />,
      text: "Founded by physicians in 2013"
    },
    {
      icon: <Heart className="text-green-500" size={24} />,
      text: "100% vegan, handmade in India"
    },
    {
      icon: <Shield className="text-blue-500" size={24} />,
      text: "GMP & ISO-certified manufacturing"
    },
    {
      icon: <CheckCircle className="text-purple-500" size={24} />,
      text: "Cruelty-free and dermatologist tested"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-rose-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3685511/pexels-photo-3685511.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Fuschia founders and product making process"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-rose-600">2013</div>
                <div className="text-sm text-gray-600">Founded</div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose Fuschia?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're not just another skincare brand. We're a physician-founded company 
              dedicated to creating pure, effective, and ethical beauty solutions that 
              honor both your skin and our planet.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  {feature.icon}
                  <span className="text-gray-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
            
            <button className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Learn More About Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyFuschia;