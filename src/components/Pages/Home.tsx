import React from "react";
import Navbar from "../../components/Global/Navbar";
import Hero from "../../components/Sections/Hero";
import WhyChooseUs from "../../components/Sections/WhyChooseUs";
import ChefsSpecials from "../../components/Sections/ChefsSpecials";
import Testimonial from "../../components/Sections/Testimonial";
import Newsletter from "../../components/Sections/Newsletter";
import Footer from "../../components/Global/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <ChefsSpecials />
        <Testimonial />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
