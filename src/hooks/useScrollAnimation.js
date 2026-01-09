import { useEffect, useRef, useState } from 'react'

export const useScrollAnimation = (threshold = 0.1) => {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Works on both scroll down and scroll up
        setIsVisible(entry.isIntersecting)
      },
      { 
        threshold,
        rootMargin: '0px 0px -100px 0px' // Trigger slightly before element enters viewport
      }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current)
      }
    }
  }, [threshold])

  return { elementRef, isVisible }
}

// Hook for individual element animations - works on both scroll directions
export const useElementAnimation = (threshold = 0.1, delay = 0) => {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger on both scroll directions - resets when leaving viewport
        setIsVisible(entry.isIntersecting)
      },
      { 
        threshold,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
      }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current)
      }
    }
  }, [threshold, delay])

  return { elementRef, isVisible }
}

// Hook for scroll position tracking
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}
