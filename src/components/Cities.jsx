import { MapPin } from 'lucide-react'

import citiesImage from '../assets/images/cities-operate.png'

const cities = [
  { name: 'Lagos' },
  { name: 'Abuja' },
  { name: 'Ibadan' },
  { name: 'Benin City' },
  { name: 'Port Harcourt' }
]

export default function Cities() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10" data-aos="fade-down">
          <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
            Cities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-4">
            Cities We Operate In
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Map Section */}
          <div 
            className="relative rounded-3xl p-8 h-[500px] overflow-hidden"
            data-aos="zoom-in"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <img 
                src={citiesImage} 
                alt="" 
                className="w-full h-full object-contain rounded-3xl"
              />
            </div>
          </div>

          {/* City List */}
          <div className="space-y-6" data-aos="fade-left">
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {cities.map((city, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 border border-orange-400 rounded-xl px-4 py-2"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <MapPin className="w-4 h-4 text-purple-700" />
                  <span className="text-sm font-semibold text-gray-900">
                    {city.name}
                  </span>
                </div>
              ))}
            </div>

            <p 
              className="text-gray-800 font-medium text-base sm:text-lg"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              We’re expanding fast, more cities launching soon!
            </p>

          </div>
        </div>
      </div>
    </section>
  )
}