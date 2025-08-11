import React from 'react';
import { ArrowRight } from 'lucide-react';

const FeaturedCategories = () => {
  const categories = [
    {
      id: 1,
      title: "Daily Essentials",
      description: "Complete your skincare routine with our gentle daily care products",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400",
      gradient: "from-rose-300 to-pink-200"
    },
    {
      id: 2,
      title: "Brightening",
      description: "Illuminate your skin with our natural brightening collection",
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400",
      gradient: "from-yellow-200 to-orange-200"
    },
    {
      id: 3,
      title: "Sensitive Skin",
      description: "Extra gentle formulas designed for delicate, sensitive skin",
      image: "https://images.pexels.com/photos/3865711/pexels-photo-3865711.jpeg?auto=compress&cs=tinysrgb&w=400",
      gradient: "from-green-200 to-teal-200"
    },
    {
      id: 4,
      title: "Naturally Clean",
      description: "Pure cleansing solutions that respect your skin's natural balance",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400",
      gradient: "from-blue-200 to-purple-200"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-cream-50 to-rose-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our curated collections designed for every skin type and concern
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-80">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-70`} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                <p className="text-sm opacity-90 mb-4 line-clamp-2">
                  {category.description}
                </p>
                <button className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 group-hover:translate-x-1">
                  <span>Shop Now</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;