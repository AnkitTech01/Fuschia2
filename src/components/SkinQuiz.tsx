import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const SkinQuiz = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-green-100 via-blue-50 to-purple-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-purple-400/20" />
              <div className="relative px-8 py-12 md:px-12 md:py-16 text-center">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-rose-400 to-purple-500 p-4 rounded-full">
                    <Sparkles className="text-white" size={32} />
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Not Sure What Suits Your Skin?
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Take our personalized 1-minute skin quiz and discover the perfect 
                  skincare routine tailored just for you. Get expert recommendations 
                  based on your unique skin type and concerns.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-rose-600">1</span>
                    </div>
                    <p className="text-gray-700 font-medium">Answer Quick Questions</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-blue-600">2</span>
                    </div>
                    <p className="text-gray-700 font-medium">Get AI Analysis</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-green-600">3</span>
                    </div>
                    <p className="text-gray-700 font-medium">Receive Custom Routine</p>
                  </div>
                </div>
                
                <button className="group bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center mx-auto">
                  <span>Start Your Skin Quiz</span>
                  <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" size={20} />
                </button>
                
                <p className="text-sm text-gray-500 mt-4">
                  ✨ Free analysis • Personalized results • Expert recommendations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkinQuiz;