import { useLocation, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar  from './components/layout/Navbar'
import Footer  from './components/layout/Footer'
import Home    from './pages/Home'
import About   from './pages/About'
import Products       from './pages/Products'
import ProductDetail  from './pages/ProductDetail'
import Contact from './pages/Contact'
import Blog    from './pages/Blog'

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* AnimatePresence enables exit animations on route change.
          key={location.key} tells it to re-mount on every navigation. */}
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.key}>
            <Route path="/"           element={<Home />} />
            <Route path="/about"      element={<About />} />
            <Route path="/products"   element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/contact"    element={<Contact />} />
            <Route path="/blog"       element={<Blog />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}
