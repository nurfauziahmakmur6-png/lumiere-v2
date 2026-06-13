import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'

const TRUST = [
  { num: '12+',   label: 'Years of Excellence' },
  { num: '5K+',   label: 'Happy Clients' },
  { num: '98%',   label: 'Satisfaction Rate' },
]

export default function Hero() {
  const containerRef = useRef(null)

  // Parallax: hero background image moves at half the scroll speed
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  }
  const childVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-cream-100"
    >
      {/* Parallax background blob */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-100 opacity-60" />
        <div
          className="absolute top-20 right-12 w-96 h-96 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7a9e72, transparent 70%)' }}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-7"
        >
          <motion.p variants={childVariants} className="section-label">
            Hair &amp; Beauty Studio
          </motion.p>

          <motion.h1
            variants={childVariants}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 leading-tight"
          >
            Reveal Your
            <span className="block text-sage-500 italic">Natural Glow</span>
          </motion.h1>

          <motion.p
            variants={childVariants}
            className="font-sans text-gray-500 text-lg leading-relaxed max-w-md"
          >
            Premium hair care and beauty treatments crafted with botanical
            ingredients — because your radiance deserves the very best.
          </motion.p>

          <motion.div variants={childVariants} className="flex flex-wrap gap-4 pt-2">
            <Link to="/products" className="btn-primary">Explore Services</Link>
            <Link to="/about"    className="btn-outline">Our Story</Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={childVariants}
            className="flex items-center gap-6 pt-4 border-t border-cream-300"
          >
            {TRUST.map(({ num, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl font-bold text-sage-500">{num}</p>
                <p className="font-sans text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image composition with parallax */}
        <div className="relative flex justify-center items-center">
          {/* Main image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10 rounded-3xl overflow-hidden w-72 h-96 shadow-2xl"
          >
            <motion.img
              style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '15%']) }}
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&auto=format&fit=crop&q=80"
              alt="Hair styling session"
              className="w-full h-full object-cover scale-110"
            />
            {/* Floating review card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-lg">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"
                  alt="Client avatar"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="font-sans text-xs font-semibold text-gray-700">Sarah M.</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="font-sans text-xs text-gray-400 ml-auto italic">"Transformed!"</p>
              </div>
            </div>
          </motion.div>

          {/* Secondary image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute -right-4 top-8 w-44 h-52 rounded-2xl overflow-hidden shadow-xl border-4 border-cream-50"
          >
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&auto=format&fit=crop&q=80"
              alt="Beauty treatment"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Tertiary image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -left-4 bottom-8 w-36 h-44 rounded-2xl overflow-hidden shadow-xl border-4 border-cream-50 hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&auto=format&fit=crop&q=80"
              alt="Makeup"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Decorative ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-6 -right-6 w-44 h-44 rounded-full border-2 border-dashed border-sage-200 opacity-50"
          />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#why-choose-us"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-sage-500 transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-sans text-xs tracking-widest uppercase">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-gray-300 to-transparent"
        />
      </motion.a>
    </section>
  )
}
