import { useEffect, useState } from 'react'

/** Returns true once the page has scrolled past `threshold` px. */
export default function useScrollPosition(threshold = 300) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
