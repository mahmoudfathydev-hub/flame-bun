"use client";

import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log("Newsletter signup:", { email });
  };

  return (
    <section className="container mb-6 mx-auto max-w-[77.5rem]">
      <div
        data-aos="zoom-in"
        className="bg-[#1a1a1a] rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

        <div className="w-full md:w-1/2 z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Join the Flame & Bun Club
          </h2>
          <p className="text-neutral-400 text-lg">
            Get secret red pass and 20% off your first order!
          </p>
        </div>

        <div className="w-full md:w-1/2 flex items-center gap-4 z-10">
          <div className="flex w-full max-w-md bg-neutral-800 rounded-full p-2 pl-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-neutral-500"
              required
            />
            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-red-600 text-white rounded-full px-8 py-6 font-bold text-base hover:bg-red-700 transition-colors"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
