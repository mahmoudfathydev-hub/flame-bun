"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AboutHero from "./components/AboutHero";
import OurStory from "./components/OurStory";
import CoreValues from "./components/CoreValues";
import SeeTheSizzle from "./components/SeeTheSizzle";

export default function AboutPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <div className="min-h-screen">
      <AboutHero />
      <OurStory />
      <CoreValues />
      <SeeTheSizzle />
    </div>
  );
}
