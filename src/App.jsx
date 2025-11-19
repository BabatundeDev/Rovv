import { useEffect } from "react";

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCards from './components/ServiceCards';
import MissionValues from './components/MissionValues';
import SafetyFeatures from './components/SafetyFeatures';
import GettingStarted from './components/GettingStarted';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Cities from './components/Cities';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';

import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 80,
      easing: "ease-out",
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFAF2] font-nohemi overflow-x-hidden">
      <Navbar />
      <Hero />
      <ServiceCards />
      <MissionValues />
      <SafetyFeatures />
      <GettingStarted />
      <Testimonials />
      <FAQ />
      <Cities />
      <AppDownload />
      <Footer />
    </div>
  );
}

export default App;
