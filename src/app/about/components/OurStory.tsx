'use client';

import React from 'react';

const OurStory: React.FC = () => {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          Our Story
        </h2>
        
        <div className="space-y-8 max-w-4xl mx-auto">
          <p 
            className="text-lg md:text-xl text-gray-700 leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            Founded with a passion for the perfect char and the softest bun, Flame & Bun started as a small neighborhood grill. Our journey is fueled by the belief that a burger should be more than just a meal—it's an experience of heat, heart, and high-quality ingredients.
          </p>
          
          <p 
            className="text-lg md:text-xl text-gray-700 leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            From our humble beginnings, we've always prioritized the "flame"—the authentic grilled taste—and the "bun"—the pillowy foundation of every bite. Every ingredient is chosen with purpose, and every recipe is tested until it meets our rigorous standards of deliciousness.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
