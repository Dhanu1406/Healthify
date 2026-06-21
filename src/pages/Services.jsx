import { Link } from 'react-router-dom'
import { CalendarCheck } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { services } from '../data/services.js'
import PageHeader from '../components/common/PageHeader.jsx'
import ServiceCard from '../components/cards/ServiceCard.jsx'

export default function Services() {
  useDocumentTitle('Services')

  return (
    <div>
      <PageHeader
        eyebrow="Our Departments"
        title="Medical Services We Offer"
        subtitle="Comprehensive, specialist-led care across every stage of life — all under one roof."
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Not sure which department you need?</h2>
          <p className="mt-3 text-gray-500">
            Book a general consultation and our doctors will guide you to the right specialist.
          </p>
          <Link
            to="/appointments"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-700"
          >
            <CalendarCheck className="h-5 w-5" /> Book Appointment
          </Link>
        </div>
      </section>
    </div>
  )
}
