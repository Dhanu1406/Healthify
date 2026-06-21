import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Stethoscope } from 'lucide-react'
import { clinicInfo } from '../../data/clinicInfo.js'

const quickLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Our Services', path: '/services' },
  { name: 'Our Doctors', path: '/doctors' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'FAQ', path: '/faq' },
]

const socialLinks = [
  { icon: Facebook, href: clinicInfo.social.facebook, label: 'Facebook' },
  { icon: Instagram, href: clinicInfo.social.instagram, label: 'Instagram' },
  { icon: Twitter, href: clinicInfo.social.twitter, label: 'Twitter' },
  { icon: Linkedin, href: clinicInfo.social.linkedin, label: 'LinkedIn' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
              <Stethoscope className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold text-white">{clinicInfo.name}</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">{clinicInfo.shortDescription}</p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-primary-600"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-gray-400 transition-colors hover:text-primary-400">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Working Hours</h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {clinicInfo.workingHours.map((slot) => (
              <li key={slot.day} className="flex justify-between gap-3">
                <span>{slot.day}</span>
                <span className="text-gray-300">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-2.5">
              <MapPin className="h-5 w-5 flex-shrink-0 text-primary-500" />
              <span>{clinicInfo.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="h-5 w-5 flex-shrink-0 text-primary-500" />
              <a href={`tel:${clinicInfo.phoneRaw}`} className="hover:text-primary-400">
                {clinicInfo.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="h-5 w-5 flex-shrink-0 text-primary-500" />
              <a href={`mailto:${clinicInfo.email}`} className="hover:text-primary-400">
                {clinicInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 px-4 py-5 text-center text-xs text-gray-500 sm:px-6 lg:px-8">
        © {year} {clinicInfo.name}. All rights reserved. Built with React &amp; Tailwind CSS.
      </div>
    </footer>
  )
}
