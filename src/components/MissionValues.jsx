import { useEffect } from "react";
import ScrollReveal from "scrollreveal";

// Import all images properly
import rovImage from '../assets/images/rov-image.png';
import ourMissionImage from '../assets/images/our-mission-image.png';
import valuesImage from '../assets/images/values-image.png';
import aboutBackground from '../assets/images/Aboutus-background.png';

export default function MissionValues() {

  useEffect(() => {
    ScrollReveal().reveal(".mv-fade", {
      duration: 900,
      distance: "40px",
      origin: "bottom",
      opacity: 0,
      easing: "ease-out",
      interval: 120,
    });

    ScrollReveal().reveal(".mv-image", {
      duration: 1000,
      distance: "60px",
      origin: "right",
      opacity: 0,
      easing: "ease-out",
    });

    ScrollReveal().reveal(".mv-image-left", {
      duration: 1000,
      distance: "60px",
      origin: "left",
      opacity: 0,
      easing: "ease-out",
    });

    ScrollReveal().reveal(".mv-badge", {
      duration: 800,
      distance: "20px",
      origin: "top",
      opacity: 0,
    });
  }, []);

  return (
    <>
      {/* Building the Future Section */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 mv-fade"
        style={{
          backgroundImage: `url(${aboutBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Floating Button */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
          <button className="bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mv-badge">
            About us
          </button>
        </div>

        {/* Content Grid */}
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-8 sm:gap-12 px-4 sm:px-6 lg:px-10">
          
          {/* Text Section */}
          <div className="space-y-4 sm:space-y-6 text-left mv-fade">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Building the Future of Seamless Transportation
            </h3>
            <p className="text-gray-700 text-base sm:text-lg lg:text-xl max-w-md font-medium">
              RideX is a modern mobility platform built to make movement simple, safe and accessible for everyone. From city rides and intercity travel to fast delivery and reliable vehicle services.
            </p>
            <button className="bg-purple-700 hover:bg-purple-800 text-white text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-lg font-medium transition duration-300">
              Download the app
            </button>
          </div>

          {/* Image Section */}
          <div className="flex justify-center">
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md h-[250px] sm:h-[350px] lg:h-[400px] rounded-3xl overflow-hidden mv-image">
              <img
                src={rovImage}
                alt="3D abstract shape"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2] mv-fade">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mv-badge">
              Why RideX
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Image */}
            <div className="relative h-[400px] rounded-3xl overflow-hidden order-2 lg:order-1 mv-image-left">
              <img
                src={ourMissionImage}
                alt="Happy passengers"
                className="object-cover w-full h-full"
              />
            </div>

            {/* Text */}
            <div className="space-y-6 order-1 lg:order-2 mv-fade">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg">
                We are mobilising movement in Africa, creating smarter, safer, and fairer mobility powered by trust, transparency, and technology.
              </p>
              <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2] mv-fade">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Text */}
            <div className="space-y-6 mv-fade">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Values
              </h2>
              <p className="text-gray-600 text-lg">
                Fair earnings, care for drivers, full transparency. At RideX, we put people and communities first, delivering exceptional mobility and empowering the everyday.
              </p>
              <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Learn more
              </button>
            </div>

            {/* Image */}
            <div className="relative h-[400px] rounded-3xl overflow-hidden mv-image">
              <img
                src={valuesImage}
                alt="Smiling people"
                className="object-cover w-full h-full"
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}