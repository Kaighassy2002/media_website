import { useElementAnimation } from '../hooks/useScrollAnimation'

const Services = () => {
  const services = [
    {
      title: 'Brand Identity',
      description:
        'Complete brand identity design including logo, color palette, typography, and brand guidelines.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0 0l4-4m-4 4l-4-4" />
        </svg>
      ),
    },
    {
      title: 'Web Design',
      description:
        'Responsive, modern websites that are fast, beautiful, and optimized for conversions.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 5h18M3 9h18M5 9v10M3 19h18" />
        </svg>
      ),
    },
    {
      title: 'UI/UX Design',
      description:
        'User-centered design solutions that create intuitive and engaging digital experiences.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      ),
    },
    {
      title: 'Video Production',
      description:
        'Professional video production, editing, and post-production services for all your needs.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.5-2.5v9L15 14M4 6h11v12H4z" />
        </svg>
      ),
    },
    {
      title: 'Digital Marketing',
      description:
        'Strategic digital marketing campaigns that drive engagement and boost your online presence.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
        </svg>
      ),
    },
    {
      title: 'Print Design',
      description:
        'Stunning print materials including brochures, business cards, packaging, and more.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 9V3h12v6M6 18h12v3H6zM6 14h12" />
        </svg>
      ),
    },
  ]

  return (
    <section
      id="services"
      className="relative py-32 sm:py-40 lg:py-48 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <HeaderSection />
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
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
          Services
        </span>
      </div>
      
      <div ref={titleRef.elementRef}>
        <h2
          className={`text-6xl sm:text-7xl md:text-8xl font-display font-black text-gray-900 mb-8 transition-all duration-800 ${
            titleRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          What We <span className="text-gray-600">Offer</span>
        </h2>
      </div>
      
      <div ref={descRef.elementRef}>
        <p 
          className={`text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ${
            descRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
          }`}
        >
          Comprehensive creative services to elevate your brand
        </p>
      </div>
    </div>
  )
}

// Service Card Component
const ServiceCard = ({ service, index }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, index * 100)
  
  const animations = ['fade-in-up', 'fade-in-left', 'fade-in-right', 'zoom-in', 'fade-in-down']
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
        case 'zoom-in':
          return 'opacity-0 scale-90'
        case 'fade-in-down':
          return 'opacity-0 translate-y-[-40px]'
        default:
          return 'opacity-0'
      }
    }
    const animationMap = {
      'fade-in-up': 'animate-fade-in-up',
      'fade-in-left': 'animate-fade-in-left',
      'fade-in-right': 'animate-fade-in-right',
      'zoom-in': 'animate-zoom-in',
      'fade-in-down': 'animate-fade-in-down',
    }
    return `${animationMap[animation] || 'animate-fade-in'} opacity-100`
  }

  return (
    <div
      ref={elementRef}
      className={`group transition-all duration-500 ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      <div
        className="relative h-full p-10 rounded-3xl border border-gray-200 bg-white
        transition-all duration-500
        group-hover:-translate-y-4
        group-hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)]"
      >
        {/* Small Icon */}
        <div
          className="absolute top-8 right-8 text-gray-400
          transition-all duration-300
          group-hover:text-gray-900
          group-hover:scale-110"
        >
          {service.icon}
        </div>

        {/* Accent Line */}
        <div className="absolute top-0 left-10 right-10 h-px bg-gray-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {service.title}
        </h3>

        <p className="text-gray-600 leading-relaxed">
          {service.description}
        </p>

        <span className="absolute bottom-8 right-10 text-sm font-mono tracking-wide text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          Explore →
        </span>
      </div>
    </div>
  )
}

export default Services
