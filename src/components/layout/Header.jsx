import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Phone, Stethoscope } from 'lucide-react'
import { clinicInfo } from '../../data/clinicInfo.js'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Doctors', path: '/doctors' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClasses = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-primary-600 ${
      isActive ? 'text-primary-600' : 'text-gray-700'
    }`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="hidden border-b border-gray-100 bg-primary-700 text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <a href={`tel:${clinicInfo.phoneRaw}`} className="flex items-center gap-1.5 hover:text-primary-100">
            <Phone className="h-3.5 w-3.5" /> {clinicInfo.phone}
          </a>
          <span className="hidden md:inline">{clinicInfo.email}</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setIsOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
            <Stethoscope className="h-5 w-5" />
          </span>
          <span className="text-base font-bold leading-tight text-gray-900 sm:text-xl">{clinicInfo.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClasses}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/appointments"
            className="rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-700"
          >
            Book Appointment
          </Link>
        </div>

        <button
          className="text-gray-700 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-2 py-2 text-sm font-medium ${
                    isActive ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/appointments"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-primary-600 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-primary-700"
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
