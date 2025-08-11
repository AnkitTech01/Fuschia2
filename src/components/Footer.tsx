import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Leaf } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    'About Us', 'Our Story', 'Ingredients', 'Sustainability', 'Blog', 'FAQs'
  ];

  const customerCare = [
    'Contact Us', 'Shipping Info', 'Returns & Exchange', 'Track Order', 'Size Guide', 'Gift Cards'
  ];

  const categories = [
    'Face Care', 'Body Care', 'Hair Care', 'Wellness', 'Gift Sets', 'New Arrivals'
  ];

  return (
    <footer className="bg-gradient-to-br from-rose-50 to-cream-50 border-t">
      {/* Newsletter Section */}
      <div className="border-b border-gray-200 bg-white/50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Stay Connected with Fuschia
            </h3>
            <p className="text-gray-600 mb-6">
              Get the latest skincare tips, exclusive offers, and product launches delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
              />
              <button className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-r from-rose-400 to-pink-500 p-3 rounded-full">
                <Leaf className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">Fuschia</h2>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Physician-founded vegan skincare brand committed to creating pure, 
              effective beauty solutions that honor both your skin and our planet. 
              Handmade with love in India since 2013.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-rose-100 hover:bg-rose-200 p-3 rounded-full transition-colors duration-300">
                <Facebook className="text-rose-600" size={20} />
              </a>
              <a href="#" className="bg-rose-100 hover:bg-rose-200 p-3 rounded-full transition-colors duration-300">
                <Instagram className="text-rose-600" size={20} />
              </a>
              <a href="#" className="bg-rose-100 hover:bg-rose-200 p-3 rounded-full transition-colors duration-300">
                <Twitter className="text-rose-600" size={20} />
              </a>
              <a href="#" className="bg-rose-100 hover:bg-rose-200 p-3 rounded-full transition-colors duration-300">
                <Youtube className="text-rose-600" size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6">About</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-600 hover:text-rose-600 transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6">Categories</h4>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <a href="#" className="text-gray-600 hover:text-rose-600 transition-colors duration-300">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6">Customer Care</h4>
            <ul className="space-y-3">
              {customerCare.map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 hover:text-rose-600 transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Contact & Certifications */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="text-rose-500" size={18} />
                  <span className="text-gray-600">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-rose-500" size={18} />
                  <span className="text-gray-600">hello@fuschia.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-rose-500" size={18} />
                  <span className="text-gray-600">Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="font-bold text-gray-800 mb-4">Certifications & Compliance</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="text-sm font-semibold text-gray-800">CIN</div>
                  <div className="text-xs text-gray-600">U24232MH2013PTC245666</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="text-sm font-semibold text-gray-800">UDYAM</div>
                  <div className="text-xs text-gray-600">UDYAM-MH-06-0012345</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="text-sm font-semibold text-gray-800">ISO Certified</div>
                  <div className="text-xs text-gray-600">ISO 9001:2015</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="text-sm font-semibold text-gray-800">GMP Certified</div>
                  <div className="text-xs text-gray-600">WHO-GMP Standards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gradient-to-r from-rose-100 to-pink-100 border-t border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 text-sm">
              © 2024 Fuschia Natural & Herbal. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-rose-600 text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 hover:text-rose-600 text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 hover:text-rose-600 text-sm transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;