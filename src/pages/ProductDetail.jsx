import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition'
import AnimatedSection from '../components/ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../components/ui/StaggerContainer'
import { getProductById, getRelatedProducts } from '../data/products'

function StarIcon({ filled = true }) {
  return (
    <svg className={`w-4 h-4 ${filled ? 'text-amber-400' : 'text-gray-300'} fill-current`} viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-sage-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProductById(id)
  const [activeImg, setActiveImg] = useState(0)
  const [added,     setAdded]     = useState(false)

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-24 bg-cream-50">
          <p className="font-serif text-3xl text-gray-800">Product not found</p>
          <Link to="/products" className="btn-primary">Back to Products</Link>
        </div>
      </PageTransition>
    )
  }

  const { name, tagline, category, price, priceDisplay, description, benefits, howToUse, images, rating, reviewCount, related } = product
  const relatedProducts = getRelatedProducts(related)

  const handleCTA = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <PageTransition>
      {/* Breadcrumb */}
      <div className="pt-28 pb-4 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 font-sans text-sm text-gray-400">
            <Link to="/"         className="hover:text-sage-500 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-sage-500 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-600">{name}</span>
          </nav>
        </div>
      </div>

      {/* Main product section */}
      <section className="py-10 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-start">

          {/* Image gallery */}
          <AnimatedSection distance={40}>
            <div className="space-y-4 sticky top-28">
              {/* Main image */}
              <motion.div
                key={activeImg}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl overflow-hidden h-[420px] bg-cream-200"
              >
                <img
                  src={images[activeImg]}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`rounded-xl overflow-hidden h-20 w-20 shrink-0 border-2 transition-all duration-200 ${
                        i === activeImg ? 'border-sage-400 shadow-md' : 'border-transparent hover:border-sage-200'
                      }`}
                    >
                      <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Product info */}
          <AnimatedSection delay={0.15}>
            <div className="space-y-6 pt-2">
              <div>
                <p className="section-label mb-2">{category}</p>
                <h1 className="font-serif text-4xl md:text-5xl text-gray-800 leading-tight">{name}</h1>
                <p className="font-sans text-gray-500 mt-2 italic">{tagline}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < rating} />)}
                </div>
                <span className="font-sans text-sm text-gray-400">{reviewCount} reviews</span>
              </div>

              {/* Price */}
              <p className="font-serif text-3xl font-bold text-gray-800">
                {priceDisplay ?? `£${price}`}
              </p>

              {/* Description */}
              <p className="font-sans text-gray-500 leading-relaxed">{description}</p>

              {/* Benefits */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-gray-800 mb-3">Key Benefits</h3>
                <ul className="space-y-2">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 font-sans text-sm text-gray-600">
                      <CheckIcon />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to use */}
              <div className="bg-cream-100 rounded-2xl p-5">
                <h3 className="font-serif text-base font-semibold text-gray-800 mb-2">How to Use</h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">{howToUse}</p>
              </div>

              {/* CTA */}
              <motion.button
                onClick={handleCTA}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-full font-sans font-semibold text-sm tracking-wide transition-all duration-300 ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-sage-500 text-white hover:bg-sage-600 hover:shadow-lg'
                }`}
              >
                {added
                  ? '✓ Added to Cart'
                  : category === 'Service'
                    ? 'Book This Service'
                    : 'Add to Cart'}
              </motion.button>

              <Link to="/contact" className="block text-center btn-ghost text-sm">
                Questions? Talk to a specialist →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-cream-100">
          <div className="max-w-7xl mx-auto px-6">
            <AnimatedSection className="mb-10">
              <h2 className="font-serif text-3xl text-gray-800">You Might Also Like</h2>
            </AnimatedSection>
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedProducts.map((rp) => (
                <motion.div key={rp.id} variants={itemVariants} className="card group">
                  <div className="overflow-hidden h-48">
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.5 }}
                      src={rp.images[0]}
                      alt={rp.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="section-label text-warm-400 mb-1">{rp.category}</p>
                    <h3 className="font-serif text-lg font-semibold text-gray-800 mb-3">{rp.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-bold text-gray-800">
                        {rp.priceDisplay ?? `£${rp.price}`}
                      </span>
                      <Link to={`/products/${rp.id}`} className="btn-outline text-xs px-4 py-2">
                        View →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}
    </PageTransition>
  )
}
