import { useScrollPosition } from '../hooks/useScrollAnimation'
import { useEffect, useState } from 'react'

const Hero = ({ scrollY }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Parallax values
  const bgOffset = scrollY * 0.25
  const contentOffset = scrollY * 0.1

  // Track mouse position for interactive lighting
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* ================= VIDEO BACKGROUND ================= */}
      <div
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        style={{ transform: `translateY(${bgOffset}px)` }}
      >
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-transparent"></div>

        {/* Film grain / texture */}
        <div className="absolute inset-0 opacity-[0.06] bg-[url('/noise.png')]"></div>
      </div>

      {/* ================= ANIMATED LIGHT RAYS ================= */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Light ray 1 - Top left */}
        <div 
          className="absolute top-0 left-0 w-1/3 h-full opacity-30"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 70%)',
            transform: 'rotate(-15deg)',
            animation: 'lightRay1 8s ease-in-out infinite',
          }}
        ></div>
        
        {/* Light ray 2 - Top right */}
        <div 
          className="absolute top-0 right-0 w-1/3 h-full opacity-25"
          style={{
            background: 'linear-gradient(225deg, rgba(255,255,255,0.3) 0%, transparent 70%)',
            transform: 'rotate(15deg)',
            animation: 'lightRay2 10s ease-in-out infinite',
          }}
        ></div>

        {/* Light ray 3 - Center */}
        <div 
          className="absolute top-1/2 left-1/2 w-1/2 h-1/2 opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            animation: 'lightRay3 12s ease-in-out infinite',
          }}
        ></div>
      </div>

      {/* ================= INTERACTIVE SPOTLIGHT ================= */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
          transition: 'background 0.3s ease-out',
        }}
      ></div>

      {/* ================= GLOWING ORBS ================= */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Orb 1 - Top left with glow */}
        <div className="absolute top-24 left-16 w-96 h-96">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '4s' }}></div>
        </div>

        {/* Orb 2 - Top right with glow */}
        <div className="absolute top-1/3 right-20 w-80 h-80">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '5s', animationDelay: '0.5s' }}></div>
        </div>

        {/* Orb 3 - Bottom left with glow */}
        <div className="absolute bottom-24 left-1/3 w-72 h-72">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl animate-ping" style={{ animationDuration: '6s', animationDelay: '1s' }}></div>
        </div>

        {/* Orb 4 - Center right with glow */}
        <div className="absolute top-1/2 right-1/4 w-64 h-64">
          <div className="absolute inset-0 bg-white/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>

      {/* ================= DECORATIVE IMAGES/OVERLAYS ================= */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        {/* Geometric shapes overlay */}
        <div className="absolute top-20 right-10 w-32 h-32 opacity-10">
          <div className="w-full h-full border-2 border-white/30 rotate-45 animate-spin-slow"></div>
        </div>
        <div className="absolute bottom-20 left-10 w-24 h-24 opacity-10">
          <div className="w-full h-full border-2 border-white/30 rotate-12 animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
        </div>

        {/* Gradient mesh overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(at 80% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
        ></div>
      </div>

      {/* ================= FLOATING PARTICLES ================= */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatParticle ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div
          className="will-change-transform"
          style={{ transform: `translateY(${contentOffset}px)` }}
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black mb-8 leading-tight relative">
            <span className="block text-white relative">
              CREATIVE
              {/* Text glow effect */}
              <span className="absolute inset-0 text-white blur-2xl opacity-50 animate-pulse">CREATIVE</span>
            </span>
            <span className="block text-gray-300 mt-2 relative">
              STUDIO
              {/* Text glow effect */}
              <span className="absolute inset-0 text-gray-300 blur-2xl opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}>STUDIO</span>
            </span>
            <span className="block text-gray-400 text-4xl sm:text-5xl md:text-6xl mt-4 font-light relative">
              Design
              {/* Text glow effect */}
              <span className="absolute inset-0 text-gray-400 blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>Design</span>
            </span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed relative">
            Creating exceptional{' '}
            <span className="text-white font-semibold relative">
              visual experiences
              <span className="absolute inset-0 text-white blur-lg opacity-30">visual experiences</span>
            </span>{' '}
            with{' '}
            <span className="text-white font-semibold relative">
              premium design
              <span className="absolute inset-0 text-white blur-lg opacity-30">premium design</span>
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#contact"
              className="group relative px-10 py-5 bg-white text-black font-bold rounded-full
                         hover:bg-gray-200 hover:scale-110 transition-all duration-300 shadow-2xl
                         overflow-hidden"
            >
              <span className="relative z-10">Start Project</span>
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-white blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>

            <a
              href="#works"
              className="group relative px-10 py-5 rounded-full font-bold text-white
                         border border-white/40 backdrop-blur-md
                         hover:bg-white/10 hover:scale-110 transition-all duration-300
                         overflow-hidden"
            >
              <span className="relative z-10">View Portfolio</span>
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </div>

      {/* ================= SCROLL INDICATOR ================= */}
      <div className="absolute bottom-8 right-8 z-30">
        <a
          href="#about"
          className="relative flex items-center justify-center w-14 h-14 rounded-full
                     bg-white/10 backdrop-blur-md border border-white/30
                     shadow-xl animate-float group"
        >
          <svg
            className="w-6 h-6 text-white relative z-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14m0 0l-5-5m5 5l5-5" />
          </svg>

          {/* Glow effect */}
          <span className="absolute w-full h-full rounded-full border border-white/40 animate-ping"></span>
          <span className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        </a>
      </div>

      {/* ================= CSS ANIMATIONS ================= */}
      <style>{`
        @keyframes lightRay1 {
          0%, 100% { opacity: 0.2; transform: rotate(-15deg) translateX(-20px); }
          50% { opacity: 0.4; transform: rotate(-15deg) translateX(20px); }
        }
        
        @keyframes lightRay2 {
          0%, 100% { opacity: 0.15; transform: rotate(15deg) translateX(20px); }
          50% { opacity: 0.35; transform: rotate(15deg) translateX(-20px); }
        }
        
        @keyframes lightRay3 {
          0%, 100% { opacity: 0.1; transform: translate(-50%, -50%) scale(0.8); }
          50% { opacity: 0.3; transform: translate(-50%, -50%) scale(1.2); }
        }
        
        @keyframes floatParticle {
          0%, 100% { 
            transform: translateY(0) translateX(0);
            opacity: 0.4;
          }
          25% { 
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-40px) translateX(-10px);
            opacity: 0.8;
          }
          75% { 
            transform: translateY(-20px) translateX(5px);
            opacity: 0.6;
          }
        }
        
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}

export default Hero
