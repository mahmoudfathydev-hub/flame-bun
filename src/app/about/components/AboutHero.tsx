"use client";

import React from "react";

const AboutHero: React.FC = () => {
  return (
    <div className="relative w-full h-screen mx-auto overflow-hidden">
      {/* Background Gradient Design */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-gray-50"></div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-red-100 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gray-200 rounded-full opacity-40 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-50 rounded-full opacity-50 blur-2xl"></div>

      {/* Subtle Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(220, 38, 38, 0.1) 35px, rgba(220, 38, 38, 0.1) 70px)`,
        }}
      ></div>

      {/* Overlay Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span className="text-red-700 text-sm font-medium tracking-wide">
              SINCE 2024
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Crafting <span className="text-red-600">Perfection</span>
            <br />
            One Burger at a Time
          </h1>

          {/* Subheading */}
          <p
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-duration="1200"
            data-aos-delay="200"
          >
            From our family kitchen to your table, we're redefining the burger
            experience with passion, quality, and unforgettable flavors.
          </p>

          {/* Stats Row */}
          <div
            className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-12"
            data-aos="fade-up"
            data-aos-duration="1400"
            data-aos-delay="400"
          >
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-red-600 mb-2">
                50+
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">
                Unique Recipes
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-gray-700 mb-2">
                100%
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">
                Fresh Ingredients
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-red-600 mb-2">
                24/7
              </div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">
                Fire Grilling
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            data-aos="fade-up"
            data-aos-duration="1600"
            data-aos-delay="600"
          >
            <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-600/25">
              Our Story
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 hover:bg-gray-50">
              View Menu
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-400 text-sm uppercase tracking-wider">
            Scroll
          </span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
