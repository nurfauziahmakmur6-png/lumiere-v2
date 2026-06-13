import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Home',     to: '/' },
  { label: 'About',    to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Blog',     to: '/blog' },
  { label: 'Contact',  to: '/contact' },
]

// Leaf logo icon (inline SVG, no external deps)
function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group shrink-0">
      <svg
        className="w-7 h-7 text-sage-500 transition-transform duration-300 group-hover:rotate-12"
        viewBox="0 0 32 32" fill="none"
      >
        <path d="M16 4C16 4 6 10 6 20C6 25.52 10.48 30 16 30C21.52 30 26 25.52 26 20C26 10 16 4 16 4Z"
          fill="currentColor" opacity="0.2" />
        <path d="M16 4C16 4 6 10 6 20C6 25.52 10.48 30 16 30C21.52 30 26 25.52 26 20C26 10 16 4 16 4Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="16" y1="30" x2="16" y2="14"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="font-serif text-xl font-semibold text-gray-800 tracking-tight">
        Lumière
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const { pathname } = useLocation()

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-cream-50/96 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Logo />

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="relative font-sans text-sm font-medium transition-colors duration-200 group"
            >
              <span className={isActive(to) ? 'text-sage-600' : 'text-gray-600 hover:text-sage-600'}>
                {label}
              </span>
              {/* Active indicator */}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-sage-400 transition-all duration-300 ${
                  isActive(to) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden md:inline-block btn-primary text-sm">
            Book Now
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-0.5 bg-gray-700 origin-center"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="block w-6 h-0.5 bg-gray-700"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-0.5 bg-gray-700 origin-center"
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="md:hidden overflow-hidden border-t border-cream-200"
          >
            <div className="bg-cream-50/98 backdrop-blur-md px-6 py-5 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <Link
                    to={to}
                    className={`block py-2.5 font-sans text-sm font-medium transition-colors ${
                      isActive(to) ? 'text-sage-600' : 'text-gray-600 hover:text-sage-600'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 + 0.1 }}
                className="pt-3"
              >
                <Link to="/contact" className="btn-primary block text-center text-sm">
                  Book Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
