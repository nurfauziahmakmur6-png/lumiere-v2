import { Link } from 'react-router-dom'

const COLUMNS = {
  Explore: [
    { label: 'Home',     to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Blog',     to: '/blog' },
  ],
  Services: [
    { label: 'Hair Colour & Cut', to: '/products/signature-colour-cut' },
    { label: 'Glow Facial',       to: '/products/glow-facial-ritual' },
    { label: 'Scalp Treatments',  to: '/products/balancing-scalp-elixir' },
    { label: 'Book a Session',    to: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy',  to: '/' },
    { label: 'Terms of Service',to: '/' },
    { label: 'Cookie Policy',   to: '/' },
  ],
}

const SOCIALS = [
  {
    name: 'Instagram',
    href: '#',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'Pinterest',
    href: '#',
    path: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z',
  },
  {
    name: 'TikTok',
    href: '#',
    path: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.23 8.23 0 004.84 1.56V6.79a4.87 4.87 0 01-1.07-.1z',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-5 sm:col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 group">
            <svg className="w-7 h-7 text-sage-400" viewBox="0 0 32 32" fill="none">
              <path d="M16 4C16 4 6 10 6 20C6 25.52 10.48 30 16 30C21.52 30 26 25.52 26 20C26 10 16 4 16 4Z"
                fill="currentColor" opacity="0.25" />
              <path d="M16 4C16 4 6 10 6 20C6 25.52 10.48 30 16 30C21.52 30 26 25.52 26 20C26 10 16 4 16 4Z"
                stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <line x1="16" y1="30" x2="16" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="font-serif text-xl text-white">Lumière</span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs">
            Revealing your natural radiance through botanical expertise and personalised care — since 2012.
          </p>
          <div className="flex gap-3 pt-2">
            {SOCIALS.map(({ name, href, path }) => (
              <a key={name} href={href} aria-label={name}
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400
                           hover:bg-sage-500 hover:text-white transition-all duration-200">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {Object.entries(COLUMNS).map(([group, items]) => (
          <div key={group}>
            <h4 className="font-sans font-semibold text-white text-sm tracking-wide mb-5">{group}</h4>
            <ul className="space-y-3">
              {items.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="font-sans text-sm hover:text-sage-400 transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {year} Lumière Hair &amp; Beauty. All rights reserved.</p>
          <Link to="/" className="text-gray-600 hover:text-sage-400 transition-colors">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
