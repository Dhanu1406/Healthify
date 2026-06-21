import { MapPin, Phone, Mail, Clock, IndianRupee } from 'lucide-react'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { clinicInfo } from '../data/clinicInfo.js'
import PageHeader from '../components/common/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'

const infoCards = [
  { icon: MapPin, title: 'Address', lines: [clinicInfo.address] },
  { icon: Phone, title: 'Phone', lines: [clinicInfo.phone] },
  { icon: Mail, title: 'Email', lines: [clinicInfo.email] },
  { icon: Clock, title: 'Hours', lines: clinicInfo.workingHours.map((s) => `${s.day}: ${s.time}`) },
  { icon: IndianRupee, title: 'Consultation Fee', lines: [clinicInfo.consultationFee] },
]

export default function Contact() {
  useDocumentTitle('Contact Us')

  return (
    <div>
      <PageHeader
        eyebrow="Get In Touch"
        title="We'd Love To Hear From You"
        subtitle="Have a question or need to speak with our team? Reach out using any of the options below."
      />

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {infoCards.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-soft">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{title}</h3>
                {lines.map((line) => (
                  <p key={line} className="text-sm text-gray-500">{line}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <ContactForm />
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-soft">
              <iframe
                src={clinicInfo.mapEmbedUrl}
                title="Clinic location map"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
