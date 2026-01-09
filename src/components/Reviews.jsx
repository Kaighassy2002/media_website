import { useState, useEffect, useRef } from 'react'
import { useElementAnimation } from '../hooks/useScrollAnimation'

const Reviews = () => {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const scrollContainerRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)

  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      rating: 5,
      comment:
        'Outstanding work! The team delivered beyond our expectations. Our new brand identity has transformed how customers perceive us.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder, DesignCo',
      rating: 5,
      comment:
        'Professional, creative, and reliable. The website they built for us increased our conversions by 40%. Highly recommended!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Marketing Director',
      rating: 5,
      comment:
        'Working with this team was a pleasure. They understood our vision and brought it to life beautifully. The attention to detail is remarkable.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Creative Director',
      rating: 5,
      comment:
        'Best investment we made for our brand. The designs are modern, fresh, and perfectly aligned with our values. Thank you!',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      role: 'Entrepreneur',
      rating: 5,
      comment:
        'From concept to execution, everything was flawless. The team is talented, responsive, and truly cares about their clients success.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Product Manager',
      rating: 5,
      comment:
        'Exceeded expectations in every way. The UI/UX design they created for our app received rave reviews from users. Exceptional work!',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
  ]

  // Auto-scroll functionality with seamless infinite loop
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let scrollAmount = 0
    const scrollSpeed = 0.8 // pixels per frame - adjust for speed
    let animationFrameId
    const cardWidth = 380 + 32 // card width + gap (32px = gap-8)

    const autoScroll = () => {
      if (!isPaused && container) {
        scrollAmount += scrollSpeed
        
        // Seamless loop: reset when we've scrolled through one set of reviews
        if (scrollAmount >= reviews.length * cardWidth) {
          scrollAmount = 0
        }
        
        container.scrollLeft = scrollAmount
      }
      
      animationFrameId = requestAnimationFrame(autoScroll)
    }

    animationFrameId = requestAnimationFrame(autoScroll)

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isPaused, reviews.length])

  // Duplicate reviews for seamless infinite loop
  const duplicatedReviews = [...reviews, ...reviews, ...reviews]

  return (
    <section
      id="reviews"
      className="relative py-32 sm:py-40 lg:py-48 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gray-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-800 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24">
          <HeaderBadge />
          <HeaderTitle />
          <HeaderDescription />
        </div>

        {/* Floating Cards - Auto-Scrolling Horizontal Row */}
        <div 
          className="mb-12 overflow-x-hidden px-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 pb-6 overflow-x-auto scrollbar-hide"
            style={{
              scrollBehavior: 'auto'
            }}
          >
            {duplicatedReviews.map((review, index) => (
              <div 
                key={`${review.id}-${index}`} 
                className="flex-shrink-0 w-[380px] sm:w-[420px]"
              >
                <FloatingReviewCard 
                  review={review} 
                  index={index % reviews.length}
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <CTAButton setShowLoginModal={setShowLoginModal} />
        </div>

        {/* Login Modal */}
        {showLoginModal && (
          <LoginModal setShowLoginModal={setShowLoginModal} />
        )}
      </div>
    </section>
  )
}

// Header Badge Component
const HeaderBadge = () => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <span 
        className={`inline-block px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-mono tracking-wider uppercase shadow-lg mb-6 transition-all duration-800 ${
          isVisible ? 'animate-fade-in-down opacity-100' : 'opacity-0 translate-y-[-20px]'
        }`}
      >
        Reviews
      </span>
    </div>
  )
}

// Header Title Component
const HeaderTitle = () => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <h2
        className={`text-6xl sm:text-7xl md:text-8xl font-display font-black mb-8 text-gray-900 transition-all duration-800 delay-100 ${
          isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-[40px]'
        }`}
      >
        Client{' '}
        <span className="relative inline-block">
          <span className="text-gray-600">Reviews</span>
          <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-50"></span>
        </span>
      </h2>
    </div>
  )
}

// Header Description Component
const HeaderDescription = () => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <p 
        className={`text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed transition-all duration-800 delay-200 ${
          isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-[40px]'
        }`}
      >
        See what our clients say about working with us
      </p>
    </div>
  )
}

// Floating Review Card Component
const FloatingReviewCard = ({ review, index }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, index * 100)
  
  const animations = [
    'fade-in-up',
    'fade-in-left',
    'fade-in-right',
    'zoom-in',
    'fade-in-down',
    'zoom-in-down'
  ]
  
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
        case 'zoom-in-down':
          return 'opacity-0 scale-90 translate-y-[-40px]'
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
      'zoom-in-down': 'animate-zoom-in-down',
    }
    return `${animationMap[animation] || 'animate-fade-in'} opacity-100`
  }

  return (
    <div
      ref={elementRef}
      className={`group relative transition-all duration-700 ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      {/* Floating Card with Shadow */}
      <div 
        className="relative p-8 rounded-3xl bg-white border border-gray-100
        shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)]
        hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.25)]
        transition-all duration-500
        transform hover:-translate-y-6 hover:scale-[1.03]
        backdrop-blur-sm h-full"
      >
        {/* Floating Effect - Subtle Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10"></div>
        
        {/* Card Content */}
        <div className="relative z-10">
          {/* Avatar and Name */}
          <div className="flex items-center mb-6">
            <div className="relative">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-gray-100 group-hover:ring-gray-200 transition-all duration-300"
              />
              {/* Avatar Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300"></div>
            </div>
            <div className="ml-4">
              <h4 className="font-black text-gray-900 text-lg group-hover:text-gray-700 transition-colors">
                {review.name}
              </h4>
              <p className="text-sm text-gray-600 font-medium">{review.role}</p>
            </div>
          </div>

          {/* Rating Stars */}
          <div className="flex mb-4">
            {[...Array(review.rating)].map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-yellow-400 group-hover:scale-110 transition-transform duration-300"
                style={{ transitionDelay: `${i * 50}ms` }}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          {/* Review Comment */}
          <p className="text-gray-700 leading-relaxed mb-4 group-hover:text-gray-900 transition-colors">
            {review.comment}
          </p>

          {/* Decorative Quote Mark */}
          <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
            <svg className="w-16 h-16 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
        </div>

        {/* Floating Shadow Effect */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-3/4 h-4 bg-gray-900/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </div>
  )
}

// CTA Button Component
const CTAButton = ({ setShowLoginModal }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <button
        onClick={() => setShowLoginModal(true)}
        className={`group inline-flex items-center gap-3 px-10 py-5 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 hover:shadow-2xl hover:scale-105 transition-all duration-300 transform ${
          isVisible ? 'animate-zoom-in opacity-100' : 'opacity-0 scale-90'
        }`}
        style={{
          transitionDuration: '800ms',
          transitionTimingFunction: 'ease-out'
        }}
      >
        <span>Post a Review</span>
        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
      <p 
        className={`text-sm text-gray-500 mt-4 transition-all duration-800 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        Login required to post a review
      </p>
    </div>
  )
}

// Login Modal Component
const LoginModal = ({ setShowLoginModal }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-in border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-gray-900">Login Required</h3>
          <button
            onClick={() => setShowLoginModal(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Please login to post a review. This helps us maintain the quality and authenticity of our reviews.
        </p>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-300"
          />
          <button
            onClick={() => setShowLoginModal(false)}
            className="w-full px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
          >
            Login
          </button>
          <p className="text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <a href="#" className="text-gray-900 hover:underline font-semibold">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Reviews
