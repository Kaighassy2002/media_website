import { useState, useEffect } from 'react'

const Navigation = ({ scrollY }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    setIsScrolled(scrollY > 50)
  }, [scrollY])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'works', 'services', 'pricing', 'reviews', 'contact']
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Works', href: '#works' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl py-3 border-b border-gray-200'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Background gradient on scroll */}
      {isScrolled && (
        <div className="absolute inset-0 bg-gradient-to-r from-white via-gray-50 to-white opacity-50"></div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 z-10">
            <a
              href="#home"
              className="group relative inline-block"
              onClick={() => setActiveSection('home')}
            >
              <span className="text-2xl font-display font-black text-gray-900 group-hover:text-black transition-all duration-300 inline-block transform group-hover:scale-110">
                CREATIVE<span className="text-gray-600 group-hover:text-gray-800">STUDIO</span>
              </span>
              {/* Logo glow effect */}
              <span className="absolute inset-0 text-gray-900 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300">
                CREATIVESTUDIO
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setActiveSection(item.href.replace('#', ''))}
                  className={`group relative px-4 py-2 font-semibold transition-all duration-300 uppercase text-xs tracking-widest ${
                    isActive
                      ? 'text-black'
                      : 'text-gray-600 hover:text-black'
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <span className="relative z-10">{item.name}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black transform scale-x-100 transition-transform duration-300"></span>
                  )}
                  
                  {/* Hover underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                  
                  {/* Background on hover */}
                  <span className="absolute inset-0 bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-95 group-hover:scale-100"></span>
                </a>
              )
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="group relative px-6 py-2.5 bg-black text-white font-bold rounded-full
                         hover:bg-gray-900 hover:scale-105 transition-all duration-300 shadow-lg
                         overflow-hidden"
            >
              <span className="relative z-10">Get Started</span>
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`relative w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 ${
                isScrolled
                  ? 'bg-gray-100 hover:bg-gray-200'
                  : 'bg-white/10 backdrop-blur-md hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute top-0 left-0 w-full h-0.5 bg-gray-900 transition-all duration-300 ${
                    isOpen ? 'rotate-45 top-2.5' : ''
                  }`}
                ></span>
                <span
                  className={`absolute top-2.5 left-0 w-full h-0.5 bg-gray-900 transition-all duration-300 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                ></span>
                <span
                  className={`absolute top-5 left-0 w-full h-0.5 bg-gray-900 transition-all duration-300 ${
                    isOpen ? '-rotate-45 top-2.5' : ''
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div
            className={`bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 p-4 ${
              isOpen ? 'animate-slide-down' : ''
            }`}
          >
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.replace('#', '')
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    setIsOpen(false)
                    setActiveSection(item.href.replace('#', ''))
                  }}
                  className={`group relative block py-3 px-4 rounded-lg font-semibold transition-all duration-300 uppercase text-sm tracking-wider mb-2 last:mb-0 ${
                    isActive
                      ? 'text-black bg-gray-100'
                      : 'text-gray-600 hover:text-black hover:bg-gray-50'
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <span className="relative z-10 flex items-center justify-between">
                    {item.name}
                    {isActive && (
                      <span className="w-2 h-2 bg-black rounded-full"></span>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-gray-200 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </a>
              )
            })}
            
            {/* Mobile CTA */}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block mt-4 py-3 px-4 bg-black text-white font-bold rounded-lg text-center
                         hover:bg-gray-900 transition-all duration-300 shadow-lg"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>

      {/* Decorative line on scroll */}
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      )}
    </nav>
  )
}

export default Navigation
