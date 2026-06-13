import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition'
import AnimatedSection from '../components/ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../components/ui/StaggerContainer'
import { PRODUCTS } from '../data/products'

const CATEGORIES = ['All', 'Hair Care', 'Scalp Care', 'Skincare', 'Service']

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default function Products() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-cream-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="section-label mb-3">What We Offer</p>
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 leading-tight">
              Products &amp; Services
            </h1>
            <p className="mt-5 text-gray-500 max-w-xl mx-auto leading-relaxed">
              Explore our curated range of botanical hair care, skincare, and in-studio treatments
              — each formulated or designed to deliver visible, lasting results.
            </p>
          </AnimatedSection>

          {/* Category filter */}
          <AnimatedSection delay={0.15} className="flex flex-wrap justify-center gap-3 mt-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all duration-200 ${
                  active === cat
                    ? 'bg-sage-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-sage-100 hover:text-sage-600 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                {filtered.map((product) => (
                  <motion.div key={product.id} variants={itemVariants} className="card group flex flex-col">
                    {/* Image */}
                    <div className="relative overflow-hidden h-52">
                      <motion.img
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.5 }}
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      {product.badge && (
                        <span className="absolute top-3 right-3 bg-sage-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-5 flex flex-col flex-1">
                      <p className="section-label text-warm-400 mb-1">{product.category}</p>
                      <h3 className="font-serif text-base font-semibold text-gray-800 mb-1">{product.name}</h3>
                      <div className="flex gap-0.5 mb-2">
                        {[...Array(product.rating)].map((_, i) => <StarIcon key={i} />)}
                        <span className="font-sans text-xs text-gray-400 ml-1.5">({product.reviewCount})</span>
                      </div>
                      <p className="font-sans text-xs text-gray-400 leading-relaxed flex-1 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-200">
                        <span className="font-serif text-base font-bold text-gray-800">
                          {product.priceDisplay ?? `£${product.price}`}
                        </span>
                        <Link
                          to={`/products/${product.id}`}
                          className="btn-primary text-xs px-4 py-2"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </StaggerContainer>
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-20 font-sans">No items in this category yet.</p>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-14 bg-sage-100">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="font-serif text-3xl text-gray-800 mb-4">Not sure where to start?</h2>
            <p className="text-gray-500 mb-6">Book a free 20-minute consultation and let our specialists guide you.</p>
            <Link to="/contact" className="btn-primary">Book a Free Consultation</Link>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  )
}
