import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../ui/StaggerContainer'

const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 3c-1.2 5.4-6 7.8-6 12a6 6 0 0012 0c0-4.2-4.8-6.6-6-12z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
      </svg>
    ),
    title: 'Botanical Ingredients',
    description:
      'Every formulation is built on certified natural botanicals, cold-pressed oils, and plant actives — free from sulphates, silicones, and parabens.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Expert Stylists',
    description:
      'Our internationally trained team brings artistry and precision to every appointment — from colour and cut to skin rituals and lash treatments.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Proven Results',
    description:
      'Science-backed treatments with independently verified results. Over 5,000 clients trust Lumière to deliver visible, lasting transformation.',
  },
]

export default function Features() {
  return (
    <section id="why-choose-us" className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label mb-3">Why Lumière</p>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800 leading-tight">Why Choose Us</h2>
          <p className="mt-4 text-gray-500 leading-relaxed">
            We blend nature, expertise, and modern beauty science to give you
            a truly elevated experience every single visit.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {FEATURES.map(({ icon, title, description }) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="group card p-8 bg-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-sage-100 flex items-center justify-center text-sage-500 mb-6
                              group-hover:bg-sage-500 group-hover:text-white transition-colors duration-300">
                {icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-800 mb-3">{title}</h3>
              <p className="font-sans text-sm text-gray-500 leading-relaxed">{description}</p>
              <div className="mt-6 w-10 h-0.5 bg-sage-300 group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
