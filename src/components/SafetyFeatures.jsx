import { Shield, DollarSign, Users, CheckCircle } from 'lucide-react'

import safetyImage from '../assets/images/safety-image.png'
import appFeatureImage from '../assets/images/app-features-image.png'

const features = [
  {
    icon: Shield,
    title: 'Smart Mobility Hub',
    description:
      'Access multiple ride types—from motorcycles to cars—all in a single app with flexible payments and real-time GPS visibility.'
  },
  {
    icon: DollarSign,
    title: 'Fair & Flexible Pricing',
    description:
      'Choose what you pay with a flexible pricing model and pay-on-trip options designed for every rider.'
  },
  {
    icon: Users,
    title: 'Empowered Services Network',
    description:
      'Consistent earnings for drivers, reliable work hours, fast payouts, and 24/7 operational support.'
  },
  {
    icon: CheckCircle,
    title: 'Safety & Trust Built-In',
    description:
      'Verified drivers, SOS protection, emergency monitoring, and a safety-first operational framework.'
  }
]

export default function SafetyFeatures() {
  return (
    <>
      {/* MAIN SAFETY CARD */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
              RideX
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6">
              Your safety comes first
            </h2>
          </div>

          <div className="bg-[#341356] rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

              {/* LEFT TEXT SIDE */}
              <div className="p-6 sm:p-8 lg:p-12 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Safety you can feel in every ride
                </h3>
                <p className="text-purple-100 text-base sm:text-lg leading-relaxed">
                  We're committed to delivering safe, fair, and high-quality rides—with verified drivers, transparent pricing, and a 5-star culture engineered into the RideX experience.
                </p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition">
                  Learn more
                </button>
              </div>

              {/* RIGHT IMAGE */}
              <div className="relative w-full h-[350px] sm:h-[400px] lg:h-[500px]">
                <img
                  src={safetyImage}
                  alt="Safety illustration"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES LIST SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
              App features
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* FEATURES */}
            <div className="space-y-10">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-5 items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-[#341356] rounded-3xl overflow-hidden w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] h-[400px] sm:h-[450px] lg:h-[500px]">
                <img
                  src={appFeatureImage}
                  alt="App features preview"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}