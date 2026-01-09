import { useScrollPosition, useElementAnimation } from '../hooks/useScrollAnimation'

const Works = () => {
  const scrollY = useScrollPosition()

  const projects = [
    {
      id: 1,
      title: 'Brand Identity',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      description: 'Complete brand identity for a tech startup',
      animation: 'zoom-in-down',
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      description: 'Modern e-commerce solution with premium UX',
      animation: 'fade-in-up',
    },
    {
      id: 3,
      title: 'Social Campaign',
      category: 'Digital Marketing',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      description: 'Viral social media campaign design',
      animation: 'fade-in-left',
    },
    {
      id: 4,
      title: 'Mobile App',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      description: 'Intuitive mobile app interface design',
      animation: 'fade-in-right',
    },
    {
      id: 5,
      title: 'Packaging',
      category: 'Print Design',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=600&fit=crop',
      description: 'Premium product packaging solution',
      animation: 'zoom-in',
    },
    {
      id: 6,
      title: 'Video Production',
      category: 'Multimedia',
      image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=800&h=600&fit=crop',
      description: 'Corporate video production and editing',
      animation: 'fade-in-down',
    },
  ]

  return (
    <section
      id="works"
      className="relative py-32 sm:py-40 lg:py-48 bg-gray-50 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <HeaderBadge />
          <HeaderTitle />
          <HeaderDescription />
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <CTAButton />
        </div>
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
        Portfolio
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
        Recent <span className="text-gray-600">Works</span>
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
        className={`text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto transition-all duration-800 delay-200 ${
          isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-[40px]'
        }`}
      >
        Showcasing our most innovative and creative projects
      </p>
    </div>
  )
}

// Project Card Component
const ProjectCard = ({ project, index }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, index * 100)
  
  // Get animation class based on project animation type
  const getAnimationClass = () => {
    if (!isVisible) {
      // Initial hidden state based on animation type
      switch (project.animation) {
        case 'zoom-in-down':
          return 'opacity-0 scale-90 translate-y-[-40px]'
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
    // Visible state with animation - use conditional classes
    const animationMap = {
      'zoom-in-down': 'animate-zoom-in-down',
      'fade-in-up': 'animate-fade-in-up',
      'fade-in-left': 'animate-fade-in-left',
      'fade-in-right': 'animate-fade-in-right',
      'zoom-in': 'animate-zoom-in',
      'fade-in-down': 'animate-fade-in-down',
    }
    return `${animationMap[project.animation] || 'animate-fade-in'} opacity-100`
  }

  return (
    <div
      ref={elementRef}
      className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      {/* Image */}
      <div className="aspect-video overflow-hidden relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-40"></div>

        {/* Category */}
        <div className="absolute top-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm text-gray-900 font-bold rounded-full text-xs uppercase tracking-wider">
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 bg-white relative">
        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-gray-600 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4">
          {project.description}
        </p>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/5 transition-all duration-500 flex items-end p-6">
          <a
            href="#"
            className="text-gray-900 font-bold hover:text-gray-600 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            View Project →
          </a>
        </div>
      </div>
    </div>
  )
}

// CTA Button Component
const CTAButton = () => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <a
        href="#contact"
        className={`inline-block px-10 py-5 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 hover:shadow-2xl hover:scale-110 transition-all duration-300 ${
          isVisible ? 'animate-zoom-in opacity-100' : 'opacity-0 scale-90'
        }`}
        style={{
          transitionDuration: '800ms',
          transitionTimingFunction: 'ease-out'
        }}
      >
        View All Projects
      </a>
    </div>
  )
}

export default Works
