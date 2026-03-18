"use client";

import Hero from "./components/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import FeatureSection from "./components/FeatureSection";
import Workflow from "./components/Workflow";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function Home() {

  useEffect(() => {
    AOS.init({
      duration: 1500,
      once: true,
    });
  })

  return (
    <main>
      <style jsx global>{`
        body {
          background-color: black;
          color: white;
          position: relative;
          font-family: sans-serif;
          height: 100vh;
          overflow-x: hidden;
          margin: 0;
        }

        h1, p, div {
          margin: 0;
        }
      `}</style>
      {/* Gradient image */}
      <img className="absolute top-0 right-0 opacity-60 -z-10" src="/gradient.png" alt="Gradient-img" />

      {/* Blur effect */}
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10"></div>

      <Header />
      <Hero />
      <FeatureSection />
      <Workflow />
      <Pricing />
      <Testimonials />
      <Footer />

    </main>
  );
}
