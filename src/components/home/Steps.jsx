import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'

const STEPS = [
  {
    step: '01',
    title: 'Personalised Consultation',
    description:
      'Every journey begins with listening. Our specialists explore your goals, hair history, and lifestyle to craft a treatment plan as individual as you are.',
    img: 'https://images.unsplash.com/photo-1610824352934-c10d87b700cc?w=600&auto=format&fit=crop&q=80',
    alt: 'Consultation',
  },
  {
    step: '02',
    title: 'Expert Treatment',
    description:
      'Sink into the experience. Our stylists and therapists deliver precision treatments with our signature botanical blends — from colour and cut to skin rituals.',
    img: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&auto=format&fit=crop&q=80',
    alt: 'Hair treatment in progress',
  },
  {
    step: '03',
    title: 'Glow & Maintain',
    description:
      'Leave radiant and equipped. We personalise your home-care ritual with product recommendations so your results stay beautiful between visits.',
    img: 'https://images.unsplash.com/photo-1556228578-626c55ccb4a4?w=600&auto=format&fit=crop&q=80',
    alt: 'Beauty products',
  },
]

export default function Steps() {
  return (
    <section className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label mb-3">The Process</p>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800 leading-tight">How It Works</h2>
          <p className="mt-4 text-gray-500">Three thoughtful steps from first hello to lasting glow.</p>
        </AnimatedSection>

        <div className="space-y-20">
          {STEPS.map(({ step, title, description, img, alt }, i) => {
            const isEven = i % 2 === 1
            return (
              <div
                key={step}
                className={`grid md:grid-cols-2 gap-12 items-center ${isEven ? 'md:[direction:rtl]' : ''}`}
              >
                {/* Image */}
                <AnimatedSection
                  delay={0}
                  distance={isEven ? -30 : 30}
                  className={isEven ? '[direction:ltr]' : ''}
                >
                  <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 group shadow-lg">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6 }}
                      src={img}
                      alt={alt}
                      className="w-full h-full object-cover"
                    />
                    {/* Step badge */}
                    <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                      <span className="font-serif text-xl font-bold text-sage-500">{step}</span>
                    </div>
                  </div>
                </AnimatedSection>

                {/* Text */}
                <AnimatedSection
                  delay={0.15}
                  distance={isEven ? 30 : -30}
                  className={`${isEven ? '[direction:ltr]' : ''} space-y-4`}
                >
                  <div className="w-10 h-0.5 bg-sage-300" />
                  <p className="section-label">Step {step}</p>
                  <h3 className="font-serif text-3xl text-gray-800">{title}</h3>
                  <p className="text-gray-500 leading-relaxed">{description}</p>
                  <Link to="/contact" className="btn-outline inline-block mt-2">Learn More</Link>
                </AnimatedSection>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
