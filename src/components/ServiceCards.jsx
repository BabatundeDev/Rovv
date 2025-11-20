import { useEffect } from "react";
import ScrollReveal from "scrollreveal";

import rideImage from '../assets/images/ride-image.png';
import deliveryImage from '../assets/images/delivery-image.png';
import carRentalImage from '../assets/images/car-rentals-image.png';
import fleetManagementImage from '../assets/images/fleet-management.png';

const services = [
  {
    title: "Rides",
    description: "Get a ride in minutes. Easy, simple, safe and affordable.",
    image: rideImage,
    badge: "RideX app",
  },
  {
    title: "Delivery",
    description: "Get anything you want, from items to food and groceries.",
    image: deliveryImage,
    badge: "RideX app",
  },
  {
    title: "Car rental",
    description: "Rent a car with or without a driver with a flexible business model.",
    image: carRentalImage,
    badge: "RideX app",
  },
  {
    title: "Fleet management",
    description: "Discover, finance and manage your fleet with end-to-end support.",
    image: fleetManagementImage,
    badge: "RideX app",
  },
];


export default function ServiceCards() {

  useEffect(() => {
    ScrollReveal().reveal(".service-card", {
      duration: 900,
      distance: "40px",
      easing: "ease-out",
      opacity: 0,
      interval: 120,
      origin: "bottom",
    });

    ScrollReveal().reveal(".service-title", {
      duration: 600,
      delay: 200,
      distance: "20px",
      origin: "bottom",
    });

    ScrollReveal().reveal(".service-description", {
      duration: 600,
      delay: 300,
      distance: "20px",
      origin: "bottom",
    });
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            RideX app
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Every journey, one RideX app
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow p-2 service-card"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden rounded-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 service-title">
                  {service.title}
                </h3>

                <p className="mb-4 text-gray-600 text-lg service-description">
                  {service.description}
                </p>

                <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-lg font-medium text-sm transition-all hover:scale-[1.03] active:scale-[0.96]">
                  Learn more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}