import { useState, useEffect, useRef } from 'react'
import { useScrollPosition, useScrollAnimation, useElementAnimation } from '../hooks/useScrollAnimation'

const About = () => {
  const scrollY = useScrollPosition()
  const { elementRef, isVisible } = useScrollAnimation(0.2)
  const imageRef = useRef(null)
  const [imageScale, setImageScale] = useState(1)
  const [imageRotate, setImageRotate] = useState(0)
  
  // Calculate scroll-based effects
  useEffect(() => {
    if (!imageRef.current) return
    
    const rect = imageRef.current.getBoundingClientRect()
    const windowHeight = window.innerHeight
    const elementTop = rect.top
    const elementCenter = elementTop + rect.height / 2
    const viewportCenter = windowHeight / 2
    
    const distanceFromCenter = Math.abs(elementCenter - viewportCenter)
    const maxDistance = windowHeight * 0.8
    
    const scrollProgress = Math.max(0, Math.min(1, 1 - distanceFromCenter / maxDistance))
    
    // Scale effect
    const scale = 0.9 + scrollProgress * 0.2
    setImageScale(scale)
    
    // Rotate effect
    const rotate = (scrollProgress - 0.5) * 5
    setImageRotate(rotate)
  }, [scrollY])
  
  // Parallax offsets
  const bgOffset = scrollY * 0.1
  const contentOffset = scrollY * 0.08
  const imageOffset = scrollY * 0.15
  const statsOffset = scrollY * 0.06

  const stats = [
    { number: '500+', label: 'Projects'},
    { number: '200+', label: 'Clients' },
    { number: '10+', label: 'Years' },
    { number: '50+', label: 'Awards' },
  ]

  const features = [
    {
      title: 'Innovation First',
      description: 'We push creative boundaries and explore new possibilities in every project.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Client Focused',
      description: 'Your vision is our mission. We work closely with you to bring your ideas to life.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Quality Driven',
      description: 'Excellence is not optional. We deliver premium results that exceed expectations.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ]

  return (
    <section
      id="about"
      ref={elementRef}
      className="relative py-32 sm:py-40 lg:py-48 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div 
        className="absolute inset-0 opacity-5 parallax"
        style={{ transform: `translateY(${bgOffset}px)` }}
      >
        <div className="absolute top-20 left-10 w-96 h-96 bg-gray-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-900 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gray-800 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] parallax"
        style={{ transform: `translateY(${bgOffset * 0.5}px)` }}
      >
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div 
          className="text-center mb-24 parallax"
          style={{ transform: `translateY(${contentOffset}px)` }}
        >
          <div 
            className={`inline-block mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <span className="inline-block px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-mono tracking-wider uppercase shadow-lg">
              About Us
            </span>
          </div>
          <h2 
            className={`text-6xl sm:text-7xl md:text-8xl font-display font-black mb-8 text-gray-900 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            We Create{' '}
            <span className="relative inline-block">
              <span className="text-gray-600">Magic</span>
              <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-50"></span>
            </span>
          </h2>
          <p 
            className={`text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            Transforming visions into stunning visual experiences through innovative design and cutting-edge technology
          </p>
        </div>

        {/* Main Content - Split Layout */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Left Side - Text Content */}
          <div 
            className="space-y-8 parallax"
            style={{ transform: `translateY(${contentOffset}px)` }}
          >
            <div 
              className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              <h3 className="text-5xl sm:text-6xl font-display font-black text-gray-900 mb-6">
                Crafting{' '}
                <span className="text-gray-600">Excellence</span>
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-gray-900 to-gray-300 mb-8"></div>
            </div>

            <div 
              className={`space-y-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                At Creative Studio, we don't just design—we craft experiences. 
                Our team of visionary creatives combines artistic passion with technical 
                expertise to deliver solutions that resonate.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                From brand identity to digital platforms, we specialize in creating 
                memorable visual narratives that elevate your brand and captivate your audience.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid gap-4 mt-10">
              {features.map((feature, index) => (
                <FeatureCard key={index} feature={feature} index={index} />
              ))}
            </div>

            <div 
              className={`mt-10 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
              >
                <span>Start Your Project</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Side - Image with Effects */}
          <div 
            ref={imageRef}
            className="relative parallax"
            style={{ 
              transform: `translateY(${imageOffset}px) scale(${imageScale}) rotate(${imageRotate}deg)`,
              transition: 'transform 0.1s cubic-bezier(0.4, 0, 0.2, 1)',
              willChange: 'transform'
            }}
          >
            <div className="relative group">
              {/* Main Image Card */}
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://i.pinimg.com/1200x/ca/6c/db/ca6cdbe7c6e5b6741dbba3e62e08d0d7.jpg"
                  alt="About Us"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Decorative Border */}
                <div className="absolute inset-0 rounded-3xl border-4 border-white/20 pointer-events-none"></div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gray-900 rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gray-800 rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-300"></div>

              {/* Badge */}
              <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-lg px-6 py-3 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-gray-900">Since 2014</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 parallax"
          style={{ transform: `translateY(${statsOffset}px)` }}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-3xl bg-white border-2 border-gray-100 hover:border-gray-900 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden`}
              style={{ 
                opacity: isVisible ? 1 : 0,
                transform: `translateY(${isVisible ? 0 : 30}px) scale(${isVisible ? 1 : 0.9})`,
                transition: `all 0.6s ease-out ${index * 0.1}s`
              }}
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 text-center">
                <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-5xl sm:text-6xl font-display font-black mb-3 text-gray-900 group-hover:text-gray-700 transition-colors">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold uppercase tracking-wider text-sm group-hover:text-gray-900 transition-colors">
                  {stat.label}
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gray-900/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Feature Card Component
const FeatureCard = ({ feature, index }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, index * 100)
  
  const animations = ['fade-in-left', 'fade-in-up', 'fade-in-right']
  const animation = animations[index % animations.length]
  
  const getAnimationClass = () => {
    if (!isVisible) {
      switch (animation) {
        case 'fade-in-left':
          return 'opacity-0 translate-x-[-40px]'
        case 'fade-in-up':
          return 'opacity-0 translate-y-[40px]'
        case 'fade-in-right':
          return 'opacity-0 translate-x-[40px]'
        default:
          return 'opacity-0'
      }
    }
    const animationMap = {
      'fade-in-left': 'animate-fade-in-left',
      'fade-in-up': 'animate-fade-in-up',
      'fade-in-right': 'animate-fade-in-right',
    }
    return `${animationMap[animation] || 'animate-fade-in'} opacity-100`
  }

  return (
    <div
      ref={elementRef}
      className={`group p-6 rounded-2xl bg-white border-2 border-gray-100 hover:border-gray-900 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      <div className="flex items-start gap-4">
        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
            {feature.title}
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
