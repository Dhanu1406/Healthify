import { Stethoscope, HeartHandshake, Leaf, Brain } from 'lucide-react'

const iconMap = {
  family: Stethoscope,
  counselling: HeartHandshake,
  ayurveda: Leaf,
  individual: Brain,
}

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || Stethoscope

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{service.title}</h3>
      <p className="text-sm leading-relaxed text-gray-500">{service.description}</p>
    </div>
  )
}
