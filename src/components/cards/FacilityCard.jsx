import { BedDouble, Siren, Accessibility, Car, Armchair, Sparkles } from 'lucide-react'

const iconMap = {
  beds: BedDouble,
  emergency: Siren,
  accessibility: Accessibility,
  parking: Car,
  seating: Armchair,
  hygiene: Sparkles,
}

export default function FacilityCard({ facility }) {
  const Icon = iconMap[facility.icon] || Sparkles

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-semibold text-gray-900">{facility.title}</h3>
      <p className="text-sm leading-relaxed text-gray-500">{facility.description}</p>
    </div>
  )
}
