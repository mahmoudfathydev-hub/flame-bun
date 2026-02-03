import React from "react";
import Hero from "../components/Sections/Hero";
import WhyChooseUs from "../components/Sections/WhyChooseUs";
import ChefsSpecials from "../components/Sections/ChefsSpecials";
import Testimonial from "../components/Sections/Testimonial";
import Newsletter from "../components/Sections/Newsletter";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <ChefsSpecials />
      <Testimonial />
      <Newsletter />
    </main>
  );
}
