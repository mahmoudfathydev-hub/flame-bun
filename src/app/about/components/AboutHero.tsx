"use client";

import React, { useRef, useEffect } from "react";

const AboutHero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .catch((e) => console.log("Autoplay prevented:", e));
    }
  }, []);

  return (
    <div className="relative w-full h-[100vh] mx-auto overflow-hidden ">
      {/* Background Video with Gradient Overlay */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        playsInline
        src="/vedio/burgerVedio.mp4"
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(0deg, #000 0%, rgba(0, 0, 0, 0) 50%)`,
        }}
      ></div>

      {/* Overlay Text */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center">
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Meet the <span className="text-red-600"> Flame & Bun </span>Family
          </h1>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
