import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const Bestsellers = () => {
  const products = [
    {
      id: 1,
      name: "Vitamin C Brightening Serum",
      benefit: "• Reduces dark spots • Brightens complexion • Anti-aging",
      image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹850",
      originalPrice: "₹1200",
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: "Gentle Cleansing Foam",
      benefit: "• Deep cleansing • pH balanced • Suitable for all skin",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹650",
      originalPrice: "₹850",
      rating: 4.6,
      reviews: 89
    },
    {
      id: 3,
      name: "Hydrating Night Cream",
      benefit: "• 24-hour moisture • Repairs overnight • Natural oils",
      image: "https://images.pexels.com/photos/3865711/pexels-photo-3865711.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹920",
      originalPrice: "₹1150",
      rating: 4.9,
      reviews: 156
    },
    {
      id: 4,
      name: "Sensitive Skin Toner",
      benefit: "• Alcohol-free • Soothes irritation • Balances pH",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹720",
      originalPrice: "₹900",
      rating: 4.7,
      reviews: 78
    },
    {
      id: 5,
      name: "Natural Exfoliating Scrub",
      benefit: "• Gentle exfoliation • Removes dead cells • Glowing skin",
      image: "https://images.pexels.com/photos/4465659/pexels-photo-4465659.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹580",
      originalPrice: "₹750",
      rating: 4.5,
      reviews: 92
    },
    {
      id: 6,
      name: "Anti-Aging Eye Cream",
      benefit: "• Reduces fine lines • Firms under-eye • Peptide complex",
      image: "https://images.pexels.com/photos/4465846/pexels-photo-4465846.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "₹1150",
      originalPrice: "₹1450",
      rating: 4.8,
      reviews: 67
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        className={`${
          index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bestselling Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most-loved skincare essentials, trusted by thousands of customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-rose-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Bestseller
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-rose-600 transition-colors duration-300">
                  {product.name}
                </h3>
                
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex space-x-1">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {product.benefit}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-rose-600">
                      {product.price}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center space-x-2">
                  <ShoppingCart size={20} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;