"use client"
// import R from '../assets/icons/R.svg'
// import O from '../assets/icons/O.svg'
// import V from '../assets/icons/V.svg'
// import V2 from '../assets/icons/V-2.svg'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full left-0 right-0 bg-[#FFFAF2] z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-purple-700">
              <h1>RideX</h1>
              {/* <div className="flex items-center gap-1">
                <img src={R} alt="R" className="w-6 h-6" />
                <img src={O} alt="O" className="w-6 h-6" />
                <img src={V} alt="V" className="w-6 h-6" />
                <img src={V2} alt="V2" className="w-6 h-6" />
              </div> */}
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8 font-nohemi">
            <a href="#rides" className="text-gray-700 hover:text-purple-700 transition-colors fw-semibold">
              Rides
            </a>
            <a href="#drive" className="text-gray-700 hover:text-purple-700 transition-colors fw-semibold">
              Drive
            </a>
            <a href="#about" className="text-gray-700 hover:text-purple-700 transition-colors fw-semibold">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-purple-700 transition-colors fw-semibold">
              Contact
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-[#FFFAF2] font-nohemi">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#rides"
              className="block px-3 py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Rides
            </a>
            <a
              href="#drive"
              className="block px-3 py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Drive
            </a>
            <a
              href="#about"
              className="block px-3 py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block px-3 py-2 text-gray-700 hover:text-purple-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
