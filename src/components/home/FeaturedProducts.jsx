import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../ui/StaggerContainer'
import { getFeaturedProducts } from '../../data/products'

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function ProductCard({ product }) {
  const { id, category, name, price, priceDisplay, description, images, badge, rating } = product
  return (
    <motion.div variants={itemVariants} className="card group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <motion.img
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.5 }}
          src={images[0]}
          alt={name}
          className="w-full h-full object-cover"
        />
        {badge && (
          <span className="absolute top-3 right-3 bg-sage-500 text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow">
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="section-label text-warm-400 mb-1">{category}</p>
        <h3 className="font-serif text-lg font-semibold text-gray-800 leading-snug mb-1">{name}</h3>
        <div className="flex gap-0.5 mb-3">
          {[...Array(rating)].map((_, i) => <StarIcon key={i} />)}
        </div>
        <p className="font-sans text-sm text-gray-400 leading-relaxed flex-1 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-cream-200">
          <span className="font-serif text-lg font-bold text-gray-800">
            {priceDisplay ?? `£${price}`}
          </span>
          <Link to={`/products/${id}`} className="btn-primary text-xs px-5 py-2">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedProducts() {
  const products = getFeaturedProducts()

  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">Featured</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800">Products &amp; Services</h2>
          </div>
          <Link to="/products" className="btn-outline self-start md:self-auto">
            View All →
          </Link>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </StaggerContainer>
      </div>
    </section>
  )
}
