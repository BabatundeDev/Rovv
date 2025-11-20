"use client"

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How does RideX work?',
    answer:
      'RideX connects riders with nearby approved drivers through a super-easy to use App. Create an account, choose your ride or delivery option from Bikes, Cars, Delivery or Car Rentals, and confirm your pick-up and drop-off details. You will be connected to the nearest driver who will come to get you. You can pay via cash or your digital wallet.',
  },
  {
    question: 'How do I become a RideX driver?',
    answer:
      'To become a RideX driver, download the RideX Driver app, complete the registration process with your vehicle documents and driver license, pass our verification checks, and you are ready to start earning. We provide full training and support to help you get started.',
  },
  {
    question: 'Can I schedule a ride ahead of time?',
    answer:
      'Yes, you can schedule rides in advance through the RideX app. Simply select your pickup time when booking, and we will ensure a driver is assigned to you at your chosen time. This feature is perfect for airport trips, important meetings, or any planned journey.',
  },
  {
    question: 'How are fares calculated on RideX?',
    answer:
      'RideX uses transparent, distance-based pricing. Your fare is calculated based on the distance traveled, time of day, and current demand. You will always see the estimated fare before confirming your ride, with no hidden charges. We offer flexible payment options including cash and digital wallets.',
  },
  {
    question: 'What safety measures does RideX provide?',
    answer:
      'Safety is our top priority. All drivers are verified and background-checked. Every ride includes real-time GPS tracking, in-app emergency support, and a safety rating system. You can share your trip details with trusted contacts and access 24/7 customer support for any concerns.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#341356] rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-[#48137c] transition-colors"
              >
                <span className="text-white font-semibold text-lg pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-white flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-purple-100">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6 font-semibold">
            Please contact our support team, we would be happy to help!
          </p>
          <button className="bg-[#5E239D] hover:bg-purple-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Contact support team
          </button>
        </div>
      </div>
    </section>
  )
}
