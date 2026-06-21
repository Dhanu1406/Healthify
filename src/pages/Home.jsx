import { Link } from 'react-router-dom'
import {
  CalendarCheck,
  PhoneCall,
  ShieldCheck,
  Clock,
  UserCheck,
  Award,
  ArrowRight,
  Phone,
} from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { clinicInfo } from '../data/clinicInfo.js'
import { services } from '../data/services.js'
import { doctors } from '../data/doctors.js'
import SectionHeading from '../components/common/SectionHeading.jsx'
import ServiceCard from '../components/cards/ServiceCard.jsx'
import DoctorCard from '../components/cards/DoctorCard.jsx'

const whyChooseUs = [
  { icon: ShieldCheck, title: 'Multi-Specialty Care', text: 'Family medicine, Ayurveda, and counselling services available under one roof.' },
  { icon: Clock, title: 'Flexible Hours', text: 'Open Monday to Saturday and Sunday mornings, with emergency admission available.' },
  { icon: UserCheck, title: 'Patient-First Care', text: 'Personalized, confidential consultations built around your needs, not a checklist.' },
  { icon: Award, title: 'Accessible Facility', text: 'Wheelchair-friendly entrance, on-site parking, and a comfortable waiting area.' },
]

export default function Home() {
  useDocumentTitle('Home')

  return (
    <div>
      <section
        className="relative overflow-hidden bg-gray-900 bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/doctor.jpg')" }}
      >
        {/* Photo background overlay for legibility, matching the page-header treatment site-wide */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-700/85 to-accent-700/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_60%)]" />

        {/* Healthcare-themed background pattern: heartbeat pulse line + medical cross dots */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="crossPattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M36 28h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="white" />
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#crossPattern)" />
        </svg>
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-white/15"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polyline
            points="0,100 150,100 190,40 230,160 270,100 320,100 360,60 400,140 440,100 1200,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-10 overflow-hidden px-4 py-14 sm:px-6 sm:py-16 md:min-h-0 md:grid-cols-2 md:overflow-visible md:py-16 lg:px-8">
          <div className="min-w-0 animate-fadeInUp">
            <span className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              Trusted Multi-Specialty Healthcare
            </span>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">{clinicInfo.name}</h1>
            <p className="mt-3 text-base text-primary-50 sm:text-lg">{clinicInfo.tagline}</p>
            <p className="mt-3 max-w-md text-sm text-primary-100 sm:text-base">{clinicInfo.shortDescription}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/appointments"
                className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl"
              >
                <CalendarCheck className="h-5 w-5" /> Book Appointment
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneCall className="h-5 w-5" /> Contact Us
              </Link>
              <a
                href={`tel:${clinicInfo.phoneRaw}`}
                className="btn-shine flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-sm font-semibold text-amber-950 shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>

          <div className="hidden min-w-0 animate-fadeInUp animate-delay-150 md:block">
            {/* Original small framed card, desktop/tablet only. */}
            <div className="mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="/doctor.jpg"
                alt={clinicInfo.name}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12 md:grid-cols-4 lg:px-8">
          {clinicInfo.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg font-bold leading-tight text-primary-600 sm:text-2xl md:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Comprehensive Healthcare Services"
            subtitle="From family medicine to specialized counselling, our departments cover a wide spectrum of care."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Sastana"
            title="Care You Can Rely On"
            subtitle="We combine multi-specialty medical care with genuine compassion to deliver a healthcare experience that puts you first."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Meet The Team"
            title="Our Doctors"
            subtitle="Dedicated specialists providing care at Sastana Health Care Center."
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 3).map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              View All Doctors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-primary-700 to-accent-600 py-16 text-white">
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to feel better?</h2>
          <p className="mt-3 text-primary-50">Book your appointment today, or reach out to us right now.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <CalendarCheck className="h-5 w-5" /> Book Your Appointment
            </Link>
            <a
              href={`tel:${clinicInfo.phoneRaw}`}
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-7 py-3 text-sm font-semibold text-amber-950 shadow-lg shadow-amber-500/30 transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
