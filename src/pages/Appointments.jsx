import { MapPin, Phone, Mail, Clock, IndianRupee } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { clinicInfo } from '../data/clinicInfo.js'
import PageHeader from '../components/common/PageHeader.jsx'
import AppointmentForm from '../components/AppointmentForm.jsx'

export default function Appointments() {
  useDocumentTitle('Book Appointment')

  return (
    <div>
      <PageHeader
        eyebrow="Book A Visit"
        title="Schedule Your Appointment"
        subtitle="Fill out the form below and our team will confirm your appointment. Calling ahead is highly recommended."
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AppointmentForm />
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-soft">
              <h3 className="mb-4 font-semibold text-gray-900">Clinic Hours</h3>
              <ul className="space-y-2.5 text-sm text-gray-500">
                {clinicInfo.workingHours.map((slot) => (
                  <li key={slot.day} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary-600" /> {slot.day}
                    </span>
                    <span>{slot.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-primary-600" /> Consultation Fee
                </span>
                <span>{clinicInfo.consultationFee}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-soft">
              <h3 className="mb-4 font-semibold text-gray-900">Need Help Booking?</h3>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary-600" />
                  <a href={`tel:${clinicInfo.phoneRaw}`} className="hover:text-primary-600">{clinicInfo.phone}</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary-600" />
                  <a href={`mailto:${clinicInfo.email}`} className="hover:text-primary-600">{clinicInfo.email}</a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" />
                  <span>{clinicInfo.address}</span>
                </li>
              </ul>
            </div>
          </div>
          </div>
        </div>
      </section>
    </div>
  )
}
