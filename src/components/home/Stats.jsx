import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedSection from '../ui/AnimatedSection'

// Animated counter that counts up when scrolled into view
function Counter({ to, suffix = '', duration = 2.2, format = false }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) =>
    format ? Math.round(v).toLocaleString() : Math.round(v)
  )
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, to, { duration, ease: 'easeOut' })
    return controls.stop
  }, [isInView, to, duration, count])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

const STATS = [
  { to: 12,   suffix: '+',   label: 'Years in Business',      format: false },
  { to: 5200, suffix: '+',   label: 'Clients Transformed',    format: true  },
  { to: 98,   suffix: '%',   label: 'Satisfaction Rate',      format: false },
]

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=80', alt: 'Beauty treatment', className: 'col-span-2 h-64 md:h-80' },
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&auto=format&fit=crop&q=80', alt: 'Skincare', className: 'col-span-1 h-64 md:h-80' },
  { src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&auto=format&fit=crop&q=80', alt: 'Salon', className: 'col-span-1 h-44' },
  { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&auto=format&fit=crop&q=80', alt: 'Hair', className: 'col-span-2 h-44' },
]

export default function Stats() {
  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Image grid with parallax stagger */}
        <AnimatedSection distance={40}>
          <div className="grid grid-cols-3 gap-3">
            {IMAGES.map(({ src, alt, className }, i) => (
              <motion.div
                key={alt}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`${className} rounded-2xl overflow-hidden`}
              >
                <img src={src} alt={alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Text & animated stats */}
        <div className="space-y-8">
          <AnimatedSection delay={0.1}>
            <p className="section-label mb-3">Our Story</p>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800 leading-tight mb-5">
              Beauty Rooted in
              <span className="italic text-sage-500"> Nature</span>
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Lumière was founded in 2012 with a simple belief: beauty care should honour both the person
              and the planet. What began as a two-chair studio has grown into a multi-award-winning space
              where passionate stylists, skin specialists, and wellness experts work side by side.
            </p>
            <p className="text-gray-500 leading-relaxed mt-4">
              Every product we formulate and every treatment we offer is guided by one commitment —
              revealing your most radiant, confident self through the power of nature.
            </p>
          </AnimatedSection>

          {/* Animated stat counters */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-cream-300">
              {STATS.map(({ to, suffix, label, format }) => (
                <div key={label}
                  className="group text-center p-4 rounded-xl hover:bg-sage-100 transition-colors duration-300">
                  <p className="font-serif text-3xl font-bold text-sage-500 group-hover:text-sage-600 transition-colors">
                    <Counter to={to} suffix={suffix} format={format} />
                  </p>
                  <p className="font-sans text-xs text-gray-400 mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <Link to="/about" className="btn-primary inline-block">Read Our Story</Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
