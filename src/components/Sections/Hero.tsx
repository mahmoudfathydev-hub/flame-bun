import React from "react";
import Button from "../UI/Button";

const Hero = () => {
  return (
    <section className="bg-white py-12 md:py-20 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[60vh]">
          {/* Left Content */}
          <div data-aos="fade-up-right" className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              THE ULTIMATE <span className="text-red-600">BURGER</span>{" "}
              EXPERIENCE
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              Indulge in our handcrafted burgers, made with the finest
              ingredients and grilled to perfection. Every bite is a journey of
              flavors that will leave you craving for more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" size="lg">
                Order Now
              </Button>
              <Button variant="outline" size="lg">
                View Menu
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div
            data-aos="fade-up-left"
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative z-10">
              <img
                src="/images/burger1.png"
                alt="Delicious Burger"
                className="w-full h-auto rounded-lg shadow-xl max-w-md lg:max-w-full"
              />
            </div>
            {/* Background decoration */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-red-100 rounded-full opacity-50 -z-10"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-red-100 rounded-full opacity-50 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
