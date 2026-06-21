import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Bot, Send, X, MessageSquareText, CalendarCheck, Phone } from 'lucide-react'
import { clinicInfo } from '../../data/clinicInfo.js'
import { faqs } from '../../data/faqs.js'
import useScrollPosition from '../../hooks/useScrollPosition.js'
import { services } from '../../data/services.js'
import { doctors } from '../../data/doctors.js'

const GREETING =
  "Hi! 👋 I'm the Sastana Health Care quick-help assistant. Ask me about hours, fees, services, doctors, or appointments."

const quickReplies = [
  { label: 'Clinic hours', query: 'What are your clinic hours?' },
  { label: 'Consultation fee', query: 'What is the consultation fee?' },
  { label: 'Our services', query: 'What services do you offer?' },
  { label: 'Our doctors', query: 'Who are your doctors?' },
]

function getBotReply(rawText) {
  const text = rawText.toLowerCase()

  if (/(hour|open|timing|time)/.test(text)) {
    return clinicInfo.workingHours.map((h) => `${h.day}: ${h.time}`).join('\n')
  }
  if (/(fee|cost|price|charge)/.test(text)) {
    return `Our approximate consultation fee is ${clinicInfo.consultationFee}.`
  }
  if (/(address|location|where|direction)/.test(text)) {
    return `We're located at: ${clinicInfo.address}`
  }
  if (/(doctor|specialist|dr\.?)/.test(text)) {
    return doctors.map((d) => `${d.name} — ${d.specialization}`).join('\n')
  }
  if (/(service|treatment|department|offer)/.test(text)) {
    return services.map((s) => `• ${s.title}`).join('\n')
  }
  if (/(emergency|admission|bed)/.test(text)) {
    return 'Emergency admission and inpatient beds are available on-site. Calling ahead helps our team prepare.'
  }
  if (/(appointment|book|schedule)/.test(text)) {
    return 'You can book an appointment on our Appointments page, or just call/WhatsApp us directly — whichever is faster for you.'
  }
  if (/(phone|call|contact|number)/.test(text)) {
    return `You can reach us at ${clinicInfo.phone} or via WhatsApp.`
  }

  const match = faqs.find((f) =>
    text.split(/\s+/).some((word) => word.length > 3 && f.question.toLowerCase().includes(word))
  )
  if (match) return match.answer

  return `I don't have a confident answer for that yet — please call us at ${clinicInfo.phone} or message us on WhatsApp for a quick reply from our team.`
}

export default function ChatbotWidget() {
  const scrolled = useScrollPosition(150)
  const isHome = useLocation().pathname === '/'
  const visible = isHome || scrolled
  const [greetingVisible, setGreetingVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }])
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    const showTimer = setTimeout(() => setGreetingVisible(true), 1200)
    const hideTimer = setTimeout(() => setGreetingVisible(false), 7000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const send = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = getBotReply(trimmed)
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }, { from: 'bot', text: reply }])
    setInput('')
  }

  const handleOpen = () => {
    setOpen(true)
    setGreetingVisible(false)
  }

  return (
    <div
      className={`fixed bottom-20 right-4 z-50 flex flex-col items-end transition-opacity duration-300 sm:bottom-24 sm:right-6 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Greeting bubble */}
      <div
        className={`relative mb-3 max-w-[15.5rem] origin-bottom-right rounded-2xl rounded-br-sm bg-white p-4 shadow-xl ring-1 ring-gray-100 transition-all duration-300 ${
          greetingVisible && !open
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-2 scale-90 opacity-0'
        }`}
      >
        <button
          onClick={() => setGreetingVisible(false)}
          aria-label="Dismiss"
          className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300"
        >
          <X className="h-3 w-3" />
        </button>
        <p className="text-sm leading-relaxed text-gray-700">
          Hi! Ask anything <span className="whitespace-nowrap">about our clinic 😊</span>
        </p>
        <button
          onClick={handleOpen}
          className="mt-2 text-xs font-semibold text-primary-600 hover:text-primary-700"
        >
          Start chatting →
        </button>
      </div>

      {/* Chat panel */}
      {open && (
        <div className="mb-3 flex h-[min(28rem,70vh)] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-100 sm:w-80">
          <div className="flex items-center justify-between bg-gradient-to-r from-primary-600 to-accent-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <MessageSquareText className="h-5 w-5" />
              <div>
                <p className="text-sm font-semibold leading-none">Quick Help Assistant</p>
                <p className="text-[11px] text-primary-50">Usually replies instantly</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1 hover:bg-white/15">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.from === 'user'
                      ? 'rounded-br-sm bg-primary-600 text-white'
                      : 'rounded-bl-sm bg-white text-gray-700 ring-1 ring-gray-100'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickReplies.map((q) => (
                <button
                  key={q.label}
                  onClick={() => send(q.query)}
                  className="rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-medium text-primary-700 hover:bg-primary-50"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-gray-100 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Type your question..."
              className="flex-1 rounded-full border border-gray-200 px-3.5 py-2 text-sm focus:border-primary-400 focus:outline-none"
            />
            <button
              onClick={() => send(input)}
              aria-label="Send"
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <a
            href={`tel:${clinicInfo.phoneRaw}`}
            className="flex items-center justify-center gap-1.5 border-t border-gray-100 bg-gray-50 py-2 text-xs font-medium text-gray-500 hover:text-primary-600"
          >
            <Phone className="h-3.5 w-3.5" /> Prefer to talk? Call {clinicInfo.phone}
          </a>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => (open ? setOpen(false) : handleOpen())}
        aria-label="Open chat assistant"
        title="Ask anything"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary-600 shadow-2xl ring-1 ring-black/5 transition-transform duration-300 hover:scale-110 hover:shadow-2xl sm:h-14 sm:w-14"
      >
        {!open && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary-400/50" />}
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>
    </div>
  )
}
