import { useState } from 'react'
import { useElementAnimation } from '../hooks/useScrollAnimation'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [focusedField, setFocusedField] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setFocusedField(null)
  }

  const contactMethods = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      value: 'hello@creativestudio.com',
      link: 'mailto:hello@creativestudio.com',
      gradient: 'from-gray-900 to-black',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      gradient: 'from-black to-gray-900',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Location',
      value: 'New York, NY',
      link: '#',
      gradient: 'from-gray-800 to-gray-900',
    },
  ]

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
    <section
      id="contact"
      className="relative py-32 sm:py-40 lg:py-48 bg-gradient-to-b from-white via-gray-100 to-white overflow-hidden"
    >
      {/* Background Decoration - Black and White Theme */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-black rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-900 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gray-800 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Grid Pattern - Black and White */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24">
          <HeaderBadge />
          <HeaderTitle />
          <HeaderDescription />
        </div>

        {/* Main Content - Split Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Left Side - Contact Methods */}
          <div>
            <ContactMethods methods={contactMethods} />
            <SocialLinks links={socialLinks} />
          </div>

          {/* Right Side - Contact Form */}
          <div>
            <ContactForm 
              formData={formData}
              focusedField={focusedField}
              setFocusedField={setFocusedField}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          </div>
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
        Contact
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
        Let's{' '}
        <span className="relative inline-block">
          <span className="text-gray-600">Connect</span>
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
        Ready to start your project? Reach out through any channel below
      </p>
    </div>
  )
}

// Contact Methods Component
const ContactMethods = ({ methods }) => {
  return (
    <div className="space-y-6 mb-12">
      {methods.map((method, index) => (
        <ContactMethodCard 
          key={index} 
          method={method} 
          index={index}
        />
      ))}
    </div>
  )
}

// Contact Method Card Component
const ContactMethodCard = ({ method, index }) => {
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
    <a
      ref={elementRef}
      href={method.link}
      className={`group relative block p-6 rounded-2xl bg-white border-2 border-gray-100 hover:border-gray-900 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] overflow-hidden ${getAnimationClass()}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
        transitionDuration: '800ms',
        transitionTimingFunction: 'ease-out'
      }}
    >
      {/* Gradient Background on Hover - Black and White */}
      <div className={`absolute inset-0 bg-gradient-to-br ${method.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      {/* Content */}
      <div className="relative z-10 flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
          {method.icon}
        </div>
        <div className="flex-1">
          <h3 className="font-black text-gray-900 group-hover:text-white transition-colors duration-300 mb-1">
            {method.label}
          </h3>
          <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
            {method.value}
          </p>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </a>
  )
}

// Social Links Component
const SocialLinks = ({ links }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div ref={elementRef}>
      <p 
        className={`text-gray-600 mb-4 font-semibold transition-all duration-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
      >
        Follow Us
      </p>
      <div className="flex gap-4">
        {links.map((social, index) => (
          <a
            key={social.name}
            href={social.url}
            className={`group w-12 h-12 bg-white border-2 border-gray-300 rounded-xl flex items-center justify-center text-gray-900 hover:bg-black hover:border-black hover:text-white transition-all duration-300 transform hover:scale-110 hover:-rotate-12 shadow-sm hover:shadow-lg ${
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

// Contact Form Component
const ContactForm = ({ formData, focusedField, setFocusedField, handleChange, handleSubmit }) => {
  const { elementRef, isVisible } = useElementAnimation(0.1)
  
  return (
    <div 
      ref={elementRef}
      className={`relative bg-white rounded-3xl shadow-2xl border-2 border-gray-100 p-8 md:p-12 overflow-hidden transition-all duration-800 ${
        isVisible ? 'animate-fade-in-right opacity-100' : 'opacity-0 translate-x-[40px]'
      }`}
    >
      {/* Decorative Background Elements - Black and White */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gray-200 via-gray-100 to-transparent rounded-bl-full opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-gray-200 via-gray-100 to-transparent rounded-tr-full opacity-30"></div>
      <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-black/5 rounded-full blur-2xl"></div>
      
      <div className="relative z-10">
        <h3 className="text-3xl font-black text-gray-900 mb-8">
          Send Us a <span className="text-gray-600">Message</span>
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name and Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              id="name"
              name="name"
              label="Name"
              type="text"
              value={formData.name}
              focusedField={focusedField}
              setFocusedField={setFocusedField}
              handleChange={handleChange}
            />
            <FormField
              id="email"
              name="email"
              label="Email"
              type="email"
              value={formData.email}
              focusedField={focusedField}
              setFocusedField={setFocusedField}
              handleChange={handleChange}
            />
          </div>

          {/* Subject */}
          <FormField
            id="subject"
            name="subject"
            label="Subject"
            type="text"
            value={formData.subject}
            focusedField={focusedField}
            setFocusedField={setFocusedField}
            handleChange={handleChange}
          />

          {/* Message */}
          <div className="relative">
            <label 
              htmlFor="message" 
              className={`absolute left-4 top-4 pointer-events-none transition-all duration-300 ${
                focusedField === 'message' || formData.message 
                  ? 'top-2 text-xs text-gray-600' 
                  : 'text-sm text-gray-500'
              }`}
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={() => setFocusedField('message')}
              onBlur={() => {
                if (!formData.message) setFocusedField(null)
              }}
              required
              rows="6"
              className="w-full pt-8 pb-2 px-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-gray-900 transition-all duration-300 resize-none bg-transparent"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="group relative w-full px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>Send Message</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gray-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </form>
      </div>
    </div>
  )
}

// Form Field Component
const FormField = ({ id, name, label, type, value, focusedField, setFocusedField, handleChange }) => {
  return (
    <div className="relative">
      <label 
        htmlFor={id} 
        className={`absolute left-4 pointer-events-none transition-all duration-300 ${
          focusedField === name || value 
            ? 'top-2 text-xs text-gray-600' 
            : 'top-4 text-sm text-gray-500'
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        value={value}
        onChange={handleChange}
        onFocus={() => setFocusedField(name)}
        onBlur={() => {
          if (!value) setFocusedField(null)
        }}
        required
        className="w-full pt-6 pb-2 px-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-gray-900 transition-all duration-300 bg-transparent"
      />
    </div>
  )
}

export default Contact
