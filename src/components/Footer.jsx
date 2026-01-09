import { useElementAnimation } from '../hooks/useScrollAnimation'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Works', href: '#works' },
      { name: 'Services', href: '#services' },
      { name: 'Contact', href: '#contact' },
    ],
    services: [
      { name: 'Brand Identity', href: '#services' },
      { name: 'Web Design', href: '#services' },
      { name: 'UI/UX Design', href: '#services' },
      { name: 'Video Production', href: '#services' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  }

  const socialLinks = [
    {
      name: 'Facebook',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      url: '#',
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ),
      url: '#',
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      url: '#',
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      url: '#',
    },
  ]

  return (
    <footer className="relative bg-black text-gray-300 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-800 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <BrandSection socialLinks={socialLinks} />

          {/* Company Links */}
          <LinkColumn title="Company" links={footerLinks.company} delay={100} />

          {/* Services Links */}
          <LinkColumn title="Services" links={footerLinks.services} delay={200} />

          {/* Legal Links */}
          <LinkColumn title="Legal" links={footerLinks.legal} delay={300} />
        </div>

        {/* Bottom Bar */}
        <BottomBar currentYear={currentYear} />
      </div>
    </footer>
  )
}

// Brand Section Component
const BrandSection = ({ socialLinks }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1)

  return (
    <div 
      ref={elementRef}
      className={`lg:col-span-2 transition-all duration-800 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <a
        href="#home"
        className="inline-block mb-6 group"
      >
        <h2 className="text-4xl font-display font-black text-white group-hover:text-gray-200 transition-colors duration-300">
          Creative<span className="text-gray-400">Studio</span>
        </h2>
      </a>
      <p className="text-gray-400 mb-8 max-w-md leading-relaxed text-lg">
        Transforming visions into stunning visual experiences. We craft
        premium designs that elevate your brand and captivate your audience.
      </p>
      
      {/* Social Links */}
      <div className="flex gap-3">
        {socialLinks.map((social, index) => (
          <a
            key={social.name}
            href={social.url}
            className={`group w-12 h-12 bg-gray-900 border-2 border-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:bg-white hover:border-white hover:text-black transition-all duration-300 transform hover:scale-110 hover:-rotate-12 shadow-sm hover:shadow-lg ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isVisible ? `${index * 50}ms` : '0ms'
            }}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  )
}

// Link Column Component
const LinkColumn = ({ title, links, delay }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1, delay)

  const getAnimationClass = () => {
    if (!isVisible) {
      return 'opacity-0 translate-y-10'
    }
    return 'opacity-100 translate-y-0'
  }

  return (
    <div 
      ref={elementRef}
      className={`transition-all duration-800 ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms'
      }}
    >
      <h4 className="text-white font-black text-lg mb-6 uppercase tracking-wider">
        {title}
      </h4>
      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="group text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2"
            >
              <span className="relative">
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </span>
              <svg 
                className="w-4 h-4 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Bottom Bar Component
const BottomBar = ({ currentYear }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1)

  return (
    <div 
      ref={elementRef}
      className={`border-t-2 border-gray-800 pt-8 transition-all duration-800 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm font-medium">
          © {currentYear} Creative Studio. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>Made with</span>
          <span className="text-white animate-pulse">♥</span>
          <span>for</span>
          <a 
            href="https://kaighassy.com/" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-200 font-semibold transition-all duration-300 relative group"
          >
            <span className="relative z-10">Kaighassy</span>
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Footer
