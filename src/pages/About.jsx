import { Link } from 'react-router-dom'
import { Target, Eye, HeartHandshake, ArrowRight } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { clinicInfo } from '../data/clinicInfo.js'
import { doctors } from '../data/doctors.js'
import { facilities } from '../data/facilities.js'
import SectionHeading from '../components/common/SectionHeading.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import FacilityCard from '../components/cards/FacilityCard.jsx'

export default function About() {
  useDocumentTitle('About Us')

  return (
    <div>
      <PageHeader eyebrow="About Us" title={clinicInfo.name} subtitle={clinicInfo.shortDescription} />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="leading-relaxed text-gray-500">
            Located near Sastan Bus Stand in {clinicInfo.addressShort}, our clinic serves as an accessible
            healthcare hub offering both modern and traditional consultation services for the local community.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="aspect-square overflow-hidden rounded-3xl shadow-soft">
              <img
                src="/clinic.avif"
                alt={`${clinicInfo.name} building`}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Our Clinic"
                title="A Welcoming Space, Built For You"
                center={false}
              />
              <p className="leading-relaxed text-gray-500">
                Located in {clinicInfo.addressShort}, our facility is designed to be accessible and comfortable —
                a wheelchair-friendly entrance, on-site parking, and a calm indoor and outdoor waiting area for
                patients and family.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="The Doctors Behind Our Care"
            subtitle="Meet the team leading consultations at Sastana Health Care Center."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="flex gap-5 rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-24 w-24 flex-shrink-0 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                  <p className="mb-2 text-sm font-medium text-primary-600">{doctor.specialization}</p>
                  <p className="text-sm leading-relaxed text-gray-500">{doctor.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              View Full Doctor Profiles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Facilities"
            title="Built For Comfort & Accessibility"
            subtitle="From wheelchair access to emergency admission, here's what's available on-site."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-gray-500">
            Note: this clinic focuses on outpatient consultation, short-stay beds, and emergency admission. For
            larger surgical setups or extended inpatient wards, the nearby government Primary Health Centre (PHC)
            may be the better fit.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8">
              <Target className="mb-4 h-9 w-9 text-primary-600" />
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Our Mission</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                To deliver accessible, compassionate, multi-specialty healthcare — combining modern medicine,
                traditional Ayurveda, and mental wellness support — to the Sasthan community and beyond.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8">
              <Eye className="mb-4 h-9 w-9 text-primary-600" />
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Our Vision</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                To be a trusted, easily accessible healthcare hub known for genuine, human-centered care for every
                patient who walks through our doors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary-700 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {clinicInfo.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-primary-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <HeartHandshake className="mx-auto mb-4 h-10 w-10 text-primary-600" />
          <h2 className="text-2xl font-bold text-gray-900">A Promise Of Better Care</h2>
          <p className="mt-3 leading-relaxed text-gray-500">
            Every member of our team is committed to treating you with care and respect. That's the Sastana
            Health Care Center difference.
          </p>
        </div>
      </section>
    </div>
  )
}
