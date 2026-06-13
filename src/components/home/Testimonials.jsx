import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'

const REVIEWS = [
  {
    id: 1,
    name: 'Amara Osei',
    role: 'Regular Client · London',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    quote:
      'I have been visiting Lumière for three years and every appointment exceeds my expectations. My hair has never felt healthier. The team truly listens and delivers beyond imagination.',
  },
  {
    id: 2,
    name: 'Camille Dupont',
    role: 'Skincare Client · Paris',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    quote:
      'The Glow Facial Ritual is unlike anything I have experienced before. My skin was luminous for weeks after. The botanicals they use are extraordinary — and the knowledge of the team is second to none.',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Colour Client · Birmingham',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    quote:
      'I was nervous about balayage for the first time but the team made me feel so comfortable. The result was breathtaking — natural, radiant, exactly what I had in mind. I booked my next appointment before leaving.',
  },
  {
    id: 4,
    name: 'Zara Ahmed',
    role: 'Product Client · Manchester',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    quote:
      'The Botanical Repair Serum is genuinely liquid gold. My damaged hair has completely recovered in three months. The staff at Lumière are knowledgeable, warm, and passionate about every client.',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
}

export default function Testimonials() {
  const [[active, dir], setSlide] = useState([0, 0])
  const [paused, setPaused]       = useState(false)

  const go = useCallback((newIdx, newDir) => {
    setSlide([(newIdx + REVIEWS.length) % REVIEWS.length, newDir])
  }, [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => go(active + 1, 1), 6000)
    return () => clearInterval(id)
  }, [paused, active, go])

  const review = REVIEWS[active]

  return (
    <section className="py-24 bg-sage-100">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <p className="section-label mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800">What Our Clients Say</h2>
        </AnimatedSection>

        <div
          className="relative bg-white rounded-3xl shadow-md p-10 md:p-14 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Decorative quote mark */}
          <div className="absolute top-6 right-10 text-sage-100 font-serif text-[7rem] leading-none select-none pointer-events-none">
            "
          </div>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative z-10 flex flex-col items-center text-center gap-6"
            >
              <img
                src={review.avatar}
                alt={review.name}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-sage-200 shadow-md"
              />
              <Stars count={review.rating} />
              <blockquote className="font-serif text-xl md:text-2xl text-gray-700 leading-relaxed italic max-w-2xl">
                "{review.quote}"
              </blockquote>
              <div>
                <p className="font-sans font-semibold text-gray-800">{review.name}</p>
                <p className="font-sans text-sm text-gray-400 mt-0.5">{review.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={() => go(active - 1, -1)}
            className="w-11 h-11 rounded-full border border-sage-300 flex items-center justify-center text-sage-500
                       hover:bg-sage-500 hover:text-white hover:border-sage-500 transition-all duration-200"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i, i > active ? 1 : -1)}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 h-2.5 bg-sage-500' : 'w-2.5 h-2.5 bg-sage-200 hover:bg-sage-300'
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => go(active + 1, 1)}
            className="w-11 h-11 rounded-full border border-sage-300 flex items-center justify-center text-sage-500
                       hover:bg-sage-500 hover:text-white hover:border-sage-500 transition-all duration-200"
            aria-label="Next"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
