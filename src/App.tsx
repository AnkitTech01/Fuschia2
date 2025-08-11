import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCategories from './components/FeaturedCategories';
import Bestsellers from './components/Bestsellers';
import WhyFuschia from './components/WhyFuschia';
import Testimonials from './components/Testimonials';
import SkinQuiz from './components/SkinQuiz';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedCategories />
        <Bestsellers />
        <WhyFuschia />
        <Testimonials />
        <SkinQuiz />
      </main>
      <Footer />
    </div>
  );
}

export default App;