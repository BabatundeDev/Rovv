import howItWorksImg from '../assets/images/howitworks-image.png'

const steps = [
  {
    number: '01',
    title: 'Download & Sign Up',
    description:
      'Create your account in minutes and choose your preferred payment method or driver.'
  },
  {
    number: '02',
    title: 'Choose Your Service',
    description:
      'Select your ride type, delivery, or car rental option — all available in one super app.'
  },
  {
    number: '03',
    title: 'Set Details & Confirm',
    description:
      'Add your destination, delivery address, or rental duration. Personalize driver and vehicle preferences.'
  },
  {
    number: '04',
    title: 'Track, Ride, or Deliver',
    description:
      'Track everything in real-time. Ride comfortably or monitor your parcel with transparent updates.'
  }
]

export default function GettingStarted() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFAF2]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full">
            How it works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6">
            Getting Started is Easy
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Image Block */}
          <div className="rounded-tl-[60px] rounded-br-[60px] overflow-hidden h-full">
            <img
              src={howItWorksImg}
              alt="How it works illustration"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Steps */}
          <div className="space-y-5">
            {steps.map((step, index) => (
              <div
                key={index}
                className="border border-gray-300 rounded-xl px-5 py-4 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-11 h-11 bg-purple-200 rounded-lg flex items-center justify-center">
                    <h1 className="text-gray-700 font-extrabold text-lg">
                      {step.number}
                    </h1>
                  </div>
                </div>

                {/* Step Text */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}