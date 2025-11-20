import { Facebook, Twitter, Instagram } from 'lucide-react'
import footerimage from '../assets/images/footer-image.png'

export default function Footer() {
  return (
    <footer className="relative text-white">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${footerimage})`,
          filter: 'blur(4px)',
          opacity: 0.6,
        }}
      ></div>

      {/* Glass Overlay */}
      <div className="relative bg-white/5 backdrop-blur-md py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Navigation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Column 1 */}
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">RideX</h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>About Us</li>
                <li>Our Mission</li>
                <li>Vision</li>
                <li>Contact</li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Ride with RideX</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Drive with RideX</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Rentals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fleet Management</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Become a Driver</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              </ul>

              {/* Social Icons */}
              <div className="flex gap-4 mt-6">
                <a href="#" className="bg-white/10 p-2 rounded hover:bg-white/20 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-2 rounded hover:bg-white/20 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-2 rounded hover:bg-white/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-white/70">
            <p>Copyright © 2025 RideX. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
