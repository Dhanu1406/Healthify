import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { clinicInfo } from '../../data/clinicInfo.js'
import useScrollPosition from '../../hooks/useScrollPosition.js'

export default function WhatsAppButton() {
  const scrolled = useScrollPosition(150)
  const isHome = useLocation().pathname === '/'
  const visible = isHome || scrolled
  const [expanded, setExpanded] = useState(false)
  const message = encodeURIComponent(`Hi, I'd like to know more about ${clinicInfo.name}.`)

  useEffect(() => {
    let interval
    const startTimer = setTimeout(() => {
      setExpanded(true)
      interval = setInterval(() => setExpanded((value) => !value), 4000)
    }, 2000)
    return () => {
      clearTimeout(startTimer)
      if (interval) clearInterval(interval)
    }
  }, [])

  return (
    <a
      href={`https://wa.me/${clinicInfo.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className={`fixed bottom-5 left-4 z-50 flex h-12 items-center overflow-hidden rounded-full bg-green-500 text-white shadow-lg transition-all duration-700 ease-in-out hover:shadow-xl sm:bottom-8 sm:left-6 sm:h-14 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${
        expanded ? 'w-40 justify-start gap-2 px-4 sm:w-44' : 'w-12 justify-center hover:scale-110 sm:w-14'
      }`}
    >
      <MessageCircle className="h-6 w-6 flex-shrink-0 sm:h-7 sm:w-7" />
      <span
        className={`whitespace-nowrap text-sm font-semibold transition-opacity duration-500 ${
          expanded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Chat with us
      </span>
    </a>
  )
}
