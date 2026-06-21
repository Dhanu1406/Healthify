import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { doctors } from '../data/doctors.js'
import PageHeader from '../components/common/PageHeader.jsx'
import DoctorCard from '../components/cards/DoctorCard.jsx'

export default function Doctors() {
  useDocumentTitle('Our Doctors')

  return (
    <div>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Our Expert Doctors"
        subtitle="The specialists leading consultations at Sastana Health Care Center."
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
