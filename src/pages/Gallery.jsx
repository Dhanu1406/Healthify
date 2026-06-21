import { useState } from 'react'
import { X } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { gallery } from '../data/gallery.js'
import PageHeader from '../components/common/PageHeader.jsx'

export default function Gallery() {
  useDocumentTitle('Gallery')
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <PageHeader
        eyebrow="Take A Look"
        title="Our Clinic Gallery"
        subtitle="A glimpse into our facilities, equipment, and the welcoming environment we've built for you."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="group relative overflow-hidden rounded-2xl shadow-soft"
            >
              <img
                src={item.url}
                alt={item.caption}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-medium text-white">{item.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            aria-label="Close"
            className="absolute right-5 top-5 text-white hover:text-gray-300"
          >
            <X className="h-8 w-8" />
          </button>
          <div className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={selected.url} alt={selected.caption} className="max-h-[80vh] w-full rounded-xl object-contain" />
            <p className="mt-3 text-center text-white">{selected.caption}</p>
          </div>
        </div>
      )}
      </section>
    </div>
  )
}
