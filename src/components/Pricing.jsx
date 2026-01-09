import { useElementAnimation } from '../hooks/useScrollAnimation'

const Pricing = () => {
  const packages = [
    {
      name: 'Starter',
      price: '$999',
      period: 'per project',
      description: 'Perfect for small businesses and startups',
      features: [
        'Logo Design',
        'Brand Colors & Typography',
        'Business Card Design',
        'Social Media Templates (5)',
        '1 Round of Revisions',
        'Delivery in 7-10 days',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$2,499',
      period: 'per project',
      description: 'Ideal for growing businesses',
      features: [
        'Complete Brand Identity',
        'Website Design (up to 5 pages)',
        'Social Media Package (15 templates)',
        'Email Signature Design',
        '3 Rounds of Revisions',
        'Delivery in 14-21 days',
        '3 Months Support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'quote',
      description: 'Tailored solutions for large organizations',
      features: [
        'Full Brand Strategy',
        'Unlimited Pages Website',
        'Custom Web Development',
        'Video Production',
        'Ongoing Marketing Support',
        'Dedicated Account Manager',
        'Priority Support',
      ],
      popular: false,
    },
  ]

  return (
    <section
      id="pricing"
      className="relative py-32 sm:py-40 lg:py-48 bg-gray-50 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <HeaderSection />
        
        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <PricingCard key={index} pkg={pkg} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Header Section Component
const HeaderSection = () => {
  const badgeRef = useElementAnimation(0.1)
  const titleRef = useElementAnimation(0.1, 100)
  const descRef = useElementAnimation(0.1, 200)

  return (
    <div className="text-center mb-24">
      <div ref={badgeRef.elementRef}>
        <span 
          className={`inline-block px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-mono tracking-wider uppercase shadow-lg mb-6 transition-all duration-800 ${
            badgeRef.isVisible ? 'animate-fade-in-down opacity-100' : 'opacity-0 translate-y-[-20px]'
          }`}
        >
          Pricing
        </span>
      </div>
      
      <div ref={titleRef.elementRef}>
        <h2 
          className={`text-6xl sm:text-7xl md:text-8xl font-display font-black mb-8 text-gray-900 transition-all duration-800 ${
            titleRef.isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          Pricing & <span className="text-gray-600">Packages</span>
        </h2>
      </div>
      
      <div ref={descRef.elementRef}>
        <p 
          className={`text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ${
            descRef.isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          Choose the perfect package for your needs
        </p>
      </div>
    </div>
  )
}

// Pricing Card Component
const PricingCard = ({ pkg, index }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, index * 100)
  
  const animations = ['fade-in-up', 'fade-in-left', 'fade-in-right']
  const animation = animations[index % animations.length]
  
  const getAnimationClass = () => {
    if (!isVisible) {
      switch (animation) {
        case 'fade-in-up':
          return 'opacity-0 translate-y-[40px]'
        case 'fade-in-left':
          return 'opacity-0 translate-x-[-40px]'
        case 'fade-in-right':
          return 'opacity-0 translate-x-[40px]'
        default:
          return 'opacity-0'
      }
    }
    const animationMap = {
      'fade-in-up': 'animate-fade-in-up',
      'fade-in-left': 'animate-fade-in-left',
      'fade-in-right': 'animate-fade-in-right',
    }
    return `${animationMap[animation] || 'animate-fade-in'} opacity-100`
  }

  return (
    <div
      ref={elementRef}
      className={`relative rounded-3xl p-8 transition-all duration-500 transform hover:scale-105 ${
        pkg.popular
          ? 'bg-gray-900 text-white shadow-2xl scale-105'
          : 'bg-white text-gray-900 shadow-lg border border-gray-200'
      } ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      {pkg.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-white text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
        <div className="mb-2">
          <span className="text-4xl font-display font-black">
            {pkg.price}
          </span>
          <span className={`text-sm ${pkg.popular ? 'text-gray-300' : 'text-gray-600'}`}>
            {' '}
            {pkg.period}
          </span>
        </div>
        <p className={`text-sm ${pkg.popular ? 'text-gray-300' : 'text-gray-600'}`}>
          {pkg.description}
        </p>
      </div>

      <ul className="space-y-4 mb-8">
        {pkg.features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <svg
              className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className={pkg.popular ? 'text-gray-200' : 'text-gray-600'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
          pkg.popular
            ? 'bg-white text-gray-900 hover:bg-gray-100'
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}
      >
        Get Started
      </a>
    </div>
  )
}

export default Pricing
