import { Apple } from 'lucide-react'
import circle1 from '../assets/icons/circle-1.svg'
import circle2 from '../assets/icons/circle-2.svg'
import circle3 from '../assets/icons/circle-3.svg'
import circle4 from '../assets/icons/circle-4.svg'
import circle5 from '../assets/icons/circle-5.svg'
import circle6 from '../assets/icons/circle-6.svg'

export default function AppDownload() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Download our app
          </h2>
          <p className="text-gray-600">
            Available for iOS and Android devices.
          </p>
        </div>

        {/* App Download Card */}
        <div className="bg-[#341356] rounded-3xl overflow-hidden relative h-[400px]">
          {/* Right-side SVG accent */}
          <div className="absolute right-0 top-0 bottom-0 w-full h-full pointer-events-none z-0">
            <img src={circle1} alt="circle1" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[300px]" />
            <img src={circle2} alt="circle2" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[260px]" />
            <img src={circle3} alt="circle3" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[220px]" />
            <img src={circle4} alt="circle4" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[180px]" />
            <img src={circle5} alt="circle5" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[140px]" />
            <img src={circle6} alt="circle6" className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[100px]" />
          </div>

          {/* Content Grid */}
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 z-10">
            {/* Text & Buttons */}
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Experience Smarter Mobility on the Go
              </h3>
              <p className="text-purple-100 text-sm sm:text-base max-w-md">
                RideX gives you control, comfort, and choice, all from one app. Book rides, bid your price, track drivers in real time, and enjoy safe, fair, and flexible mobility wherever you are.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl transition-colors"
                >
                  Download the app
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
