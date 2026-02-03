"use client";

import React, { useState } from "react";

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      label: "Verified Foodie",
      content:
        "Absolutely the best burgers I've ever had! The quality is consistently amazing, and the flavors are out of this world. Flame & Bun has become my go-to spot for satisfying my burger cravings.",
      rating: 5,
    },
    {
      id: 2,
      name: "Mike Chen",
      label: "Verified Foodie",
      content:
        "As someone who's tried burgers all over the city, I can confidently say Flame & Bun stands out. The attention to detail and fresh ingredients make all the difference.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      label: "Verified Foodie",
      content:
        "The Chef's Specials are incredible! Every visit is a new adventure. The staff is friendly and the service is always top-notch. Highly recommend!",
      rating: 5,
    },
  ];

  const currentTestimonial = testimonials[currentIndex];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section data-aos="fade-up" className="py-16 bg-gray-50 w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Fans Say
          </h2>
          <div className="w-20 h-1 bg-red-600 mx-auto"></div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          {/* Star Rating */}
          <div className="flex justify-center mb-6">
            {[...Array(currentTestimonial.rating)].map((_, i) => (
              <svg
                key={i}
                className="w-6 h-6 text-red-600 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>

          {/* Testimonial Content */}
          <blockquote className="text-center mb-8">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
              "{currentTestimonial.content}"
            </p>
          </blockquote>

          {/* Customer Info */}
          <div className="text-center mb-8">
            <cite className="not-italic">
              <div className="font-semibold text-gray-900 text-lg">
                {currentTestimonial.name}
              </div>
              <div className="text-sm text-red-600 font-medium">
                {currentTestimonial.label}
              </div>
            </cite>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-red-600" : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Next testimonial"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
