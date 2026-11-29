import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Menu,
  X,
  MessageCircle,
  Linkedin,
  Instagram,
  Facebook,
  PhoneCall,
  Mail,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import { Container, Button } from './ui'
import Seo from './Seo'

const links = [
  ['Hospitals', '/hospitals'],
  ['Doctors', '/doctors'],
  ['Find Jobs', '/jobs'],
  ['Lease & Sale', '/hospital-lease-sale'],
  ['Equipment', '/medical-equipment'],
  ['Blog', '/blog'],
]

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919166660755?text=Hello%20Medital%20Placement%2C%20I%20would%20like%20to%20discuss%20a%20healthcare%20requirement."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Medital Placement on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#1E8E5A] p-3.5 text-white shadow-elevated transition duration-200 hover:scale-105 hover:bg-[#177248]"
    >
      <MessageCircle size={24} />
    </a>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <Seo />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-clinical focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="border-b border-clinical-dark/15 bg-clinical-dark text-xs text-[#DCE9F1]">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-2">
          <p className="flex items-center gap-2 font-medium">
            <ShieldCheck size={14} className="shrink-0 text-warm-amber" />
            <span>Pan-India Doctor Recruitment, Hospital Advisory &amp; Medical Asset Desk</span>
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href="tel:+919166660755"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <PhoneCall size={13} className="text-warm-amber" />
              <span>+91 91666 60755</span>
            </a>
            <a
              href="mailto:meditalplacement@gmail.com"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail size={13} className="text-warm-amber" />
              <span>meditalplacement@gmail.com</span>
            </a>
          </div>
        </Container>
      </div>

      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="Medital Placement home" className="flex shrink-0 items-center">
            <img
              className="h-12 w-auto max-w-[185px] object-contain sm:h-14 sm:max-w-[215px]"
              src="/medital-placement-logo.jpeg"
              alt="Medital Placement — Connecting Healthcare Talent Across India"
              width="215"
              height="56"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {links.map(([label, path]) => (
              <NavLink key={path} className="nav-link whitespace-nowrap" to={path}>
                {label}
              </NavLink>
            ))}
            <Button to="/contact" className="ml-1 shrink-0">
              Talk to us
              <ArrowRight size={15} />
            </Button>
          </nav>

          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-porcelain text-clinical lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </Container>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <Container className="py-4">
                <div className="grid divide-y divide-line">
                  {links.map(([label, path]) => (
                    <NavLink
                      key={path}
                      to={path}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 text-base font-medium transition ${
                          isActive ? 'text-clinical font-semibold' : 'text-ink'
                        }`
                      }
                    >
                      <span>{label}</span>
                      <ArrowRight size={15} className="text-medical-teal" />
                    </NavLink>
                  ))}
                </div>
                <div className="mt-4 grid gap-3 border-t border-line pt-4">
                  <Button to="/contact" className="w-full" onClick={() => setOpen(false)}>
                    Talk to our team
                  </Button>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <a href="tel:+919166660755" className="font-semibold text-clinical">
                      +91 91666 60755
                    </a>
                    <a href="tel:+918423522325" className="font-semibold text-clinical">
                      +91 84235 22325
                    </a>
                  </div>
                </div>
              </Container>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="overflow-x-clip">
        <Outlet />
      </main>

      <footer className="bg-clinical-dark py-14 text-[#E3EEF4] sm:py-18">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.8fr_1.1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="inline-block rounded-xl bg-white p-2 shadow-sm">
                <img
                  className="h-14 w-auto max-w-[200px] object-contain"
                  src="/medital-placement-logo.jpeg"
                  alt="Medital Placement"
                  width="200"
                  height="56"
                />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-6 text-[#C4D7E2]">
                Connecting doctors, clinical leaders and hospitals across India with trusted
                recruitment, hospital consultancy and healthcare asset advisory.
              </p>
              <div className="mt-5 flex gap-3">
                <a
                  aria-label="Medital Placement on LinkedIn"
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 p-2 text-[#C4D7E2] transition hover:border-warm-amber hover:text-white"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  aria-label="Medital Placement on Instagram"
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 p-2 text-[#C4D7E2] transition hover:border-warm-amber hover:text-white"
                >
                  <Instagram size={17} />
                </a>
                <a
                  aria-label="Medital Placement on Facebook"
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 p-2 text-[#C4D7E2] transition hover:border-warm-amber hover:text-white"
                >
                  <Facebook size={17} />
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-white">For Professionals</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C4D7E2]">
                <li>
                  <Link className="transition hover:text-white" to="/jobs">
                    Find Healthcare Jobs
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/doctors">
                    Doctor Opportunities
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/candidates">
                    Career Advisory
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/contact?tab=doctor">
                    Register Your Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-white">For Hospitals</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C4D7E2]">
                <li>
                  <Link className="transition hover:text-white" to="/hospitals">
                    Hospital Recruitment
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/employers">
                    Hire Doctors &amp; Teams
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/consultancy">
                    Hospital Consultancy
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/hospital-lease-sale">
                    Hospital Lease &amp; Sale
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-white">Resources</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C4D7E2]">
                <li>
                  <Link className="transition hover:text-white" to="/medical-equipment">
                    Medical Equipment
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/blog">
                    Healthcare Blog
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/about">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="transition hover:text-white" to="/contact">
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold text-white">Direct Contact</p>
              <address className="mt-4 space-y-2.5 not-italic text-sm leading-6 text-[#C4D7E2]">
                <div>
                  <a className="transition hover:text-white" href="mailto:meditalplacement@gmail.com">
                    meditalplacement@gmail.com
                  </a>
                </div>
                <div>
                  <a className="transition hover:text-white" href="tel:+919166660755">
                    Jagvijay · +91 91666 60755
                  </a>
                </div>
                <div>
                  <a className="transition hover:text-white" href="tel:+918423522325">
                    Sahil Ahmad · +91 84235 22325
                  </a>
                </div>
              </address>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#AFC6D4] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Medital Placement. All rights reserved.</span>
            <div className="flex flex-wrap gap-5">
              <Link className="hover:text-white" to="/about">
                About Medital Placement
              </Link>
              <Link className="hover:text-white" to="/blog">
                Insights &amp; Guides
              </Link>
              <Link className="hover:text-white" to="/contact">
                Enquiry Desk
              </Link>
            </div>
          </div>
        </Container>
      </footer>

      <WhatsAppButton />
    </>
  )
}
