import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQAccordion({ faqs }) {
  const [openId, setOpenId] = useState(faqs?.[0]?.id ?? null)

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id
        return (
          <div
            key={faq.id}
            className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-soft"
          >
            <button
              onClick={() => toggle(faq.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 flex-shrink-0 text-primary-600 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
              style={{ display: 'grid' }}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-sm leading-relaxed text-gray-500">{faq.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
