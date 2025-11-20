"use client"

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    text: "RideX truly made my daily trips easier! I love the ease and simplicity of scheduling rides. The pricing is fair, and the app feels safe with all the driver verification and tracking features. I recommend RideX to everyone!",
    name: 'Adé Adebayo',
    role: 'Daily RideX Rider',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80',
    rating: 5
  },
  {
    text: "As a driver, RideX has been a game-changer for me. Fair earnings, flexible hours, and quick payouts make it worth it. The support team is always there when I need help. I'm proud to be part of the RideX community!",
    name: 'Chioma Okafor',
    role: 'RideX Driver',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    rating: 5
  },
  {
    text: "The fleet management feature is incredible! Managing multiple vehicles has never been easier. RideX provides end-to-end support and transparent tracking. It's revolutionizing how we run our business.",
    name: 'Kwame Mensah',
    role: 'Fleet Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 5
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            What Our Users Are Saying
          </h2>
          <p className="text-black text-lg max-w-2xl mx-auto font-semibold">
            Hear from riders and drivers who've made RideX part of their everyday journeys
          </p>
        </div>

        {/* Testimonials */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {testimonials.map((testimonial, index) => {
              const isActive = index === currentIndex
              const isPrev = index === (currentIndex - 1 + testimonials.length) % testimonials.length
              const isNext = index === (currentIndex + 1) % testimonials.length

              return (
                <div
                  key={index}
                  className={`bg-[#341356] rounded-2xl p-6 transition-all duration-500 ${
                    isActive
                      ? 'md:scale-100 order-2'
                      : isPrev
                      ? 'md:scale-90 order-1 hidden md:block'
                      : isNext
                      ? 'md:scale-90 order-3 hidden md:block'
                      : 'hidden'
                  }`}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white mb-6 text-sm leading-relaxed">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-purple-300 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 bg-purple-200 hover:bg-purple-300 rounded-lg flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-purple-900" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-10 h-10 bg-purple-200 hover:bg-purple-300 rounded-lg flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-purple-900" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
