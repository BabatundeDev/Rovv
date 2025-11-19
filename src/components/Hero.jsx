import { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import { CheckCircle } from 'lucide-react'

import heroImage from '../assets/images/hero-image.png'
import heroSmall from '../assets/images/hero-small.png'


export default function Hero() {

  useEffect(() => {
    ScrollReveal().reveal(".hero-text", {
      distance: "40px",
      duration: 900,
      origin: "left",
      opacity: 0,
      easing: "ease-out",
    });

    ScrollReveal().reveal(".hero-img", {
      distance: "40px",
      duration: 1000,
      origin: "right",
      opacity: 0,
      easing: "ease-out",
    });

    ScrollReveal().reveal(".hero-labels span", {
      interval: 120,
      distance: "20px",
      origin: "bottom",
      opacity: 0,
    });
  }, []);

  return (
    <section className="pt-24 px-3 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left Text Section */}
          <div className="space-y-6 hero-text">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight transition-all duration-500">
              Your Ride<br />
              Starts Here
            </h1>

            <p className="text-lg text-gray-700 max-w-lg font-semibold transition-opacity duration-700">
              A mobility platform made for people.<br />
              Because every ride should be safe,<br />
              affordable, and fair, for riders and drivers.
            </p>

            <button className="bg-purple-700 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer">
              Download the App
            </button>

            <div className="flex items-center gap-2 text-sm text-gray-700 transition-opacity duration-700">
              <img src={heroSmall} alt="hero-car" className='rounded-xl w-5 h-5' />
              <span className="font-semibold text-orange-400">10,000+</span> 
              <span className='font-semibold'>Rides completed</span>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden hero-img transition-all duration-700">
            <img
              src={heroImage}
              alt="Couple walking toward luxury car"
              className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
            />

            {/* Text Labels */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-around gap-6 cursor-pointer hero-labels">
              <span className="text-white px-4 py-1 text-sm font-semibold border-b border-white pb-1 hover:opacity-80 transition-opacity">
                Ride
              </span>
              <span className="text-white px-4 py-1 text-sm font-semibold border-b border-white pb-1 hover:opacity-80 transition-opacity">
                Drive
              </span>
              <span className="text-white px-4 py-1 text-sm font-semibold border-b border-white pb-1 hover:opacity-80 transition-opacity">
                Money
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}