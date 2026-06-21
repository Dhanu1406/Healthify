import { Mail, Phone, GraduationCap, Briefcase } from 'lucide-react'

export default function DoctorCard({ doctor }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div className="aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
        <p className="mb-3 text-sm font-medium text-primary-600">{doctor.specialization}</p>

        <div className="mb-4 space-y-1.5 text-sm text-gray-500">
          <p className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-gray-400" /> {doctor.qualification}
          </p>
          <p className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-gray-400" /> {doctor.experience}
          </p>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-gray-500">{doctor.bio}</p>

        <div className="flex gap-3 border-t border-gray-100 pt-4 text-sm">
          <a href={`mailto:${doctor.email}`} className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600">
            <Mail className="h-4 w-4" /> Email
          </a>
          <a href={`tel:${doctor.phone}`} className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600">
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </div>
    </div>
  )
}
