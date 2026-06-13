import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageTransition from '../components/ui/PageTransition'
import AnimatedSection from '../components/ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../components/ui/StaggerContainer'

const VALUES = [
  {
    icon: '🌿',
    title: 'Nature First',
    description: 'Every ingredient is chosen for its botanical efficacy and environmental impact. We source sustainably and formulate cleanly — no compromises.',
  },
  {
    icon: '✦',
    title: 'Precision & Artistry',
    description: 'Beauty is both science and craft. Our specialists combine technical mastery with an artist\'s eye to create results that are precise and utterly personal.',
  },
  {
    icon: '♾',
    title: 'Lasting Relationships',
    description: 'We invest in understanding each client deeply. The best result is a lasting one — so we build care plans, not just appointments.',
  },
  {
    icon: '◎',
    title: 'Radical Transparency',
    description: 'From ingredient lists to pricing, we believe you deserve to know exactly what you are putting on your skin and hair — and why.',
  },
]

const TEAM = [
  {
    name: 'Isabelle Laurent',
    role: 'Founder & Creative Director',
    bio: 'With 20 years spanning Parisian ateliers and London studios, Isabelle founded Lumière to bring couture-level hair artistry to botanical beauty. She leads colour and training.',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Dr Amara Cole',
    role: 'Lead Cosmetic Chemist',
    bio: 'A PhD-holding cosmetic chemist and self-confessed ingredient nerd, Amara formulates every Lumière product from scratch in our in-house lab using certified organic actives.',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Priya Mehta',
    role: 'Head Skin Therapist',
    bio: 'Trained in Paris and Mumbai, Priya brings a holistic approach to skincare that blends Ayurvedic wisdom with modern dermatology. She leads our treatment room team.',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Zara Obi',
    role: 'Senior Curl Specialist',
    bio: 'Zara is the UK\'s foremost educator on textured hair care. She works with clients of every curl pattern and has trained stylists across Europe in her specialist techniques.',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=80',
  },
]

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-cream-100 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-sage-100 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <AnimatedSection>
              <p className="section-label mb-3">Our Story</p>
              <h1 className="font-serif text-5xl md:text-6xl text-gray-800 leading-tight">
                Beauty Rooted<br />in <span className="italic text-sage-500">Nature</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.15} className="mt-6 space-y-4">
              <p className="text-gray-500 leading-relaxed">
                Lumière was born in 2012 from a single conviction: that truly great beauty care should
                honour both the person receiving it and the planet providing its ingredients.
              </p>
              <p className="text-gray-500 leading-relaxed">
                What began as a two-chair studio in Marylebone has grown into a multi-award-winning
                space where passionate stylists, skin specialists, and wellness experts work under one
                roof — united by a commitment to botanical expertise and personalised care.
              </p>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.2} distance={40}>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden h-72">
                <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&auto=format&fit=crop&q=80"
                  alt="Studio" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="rounded-2xl overflow-hidden h-72 mt-8">
                <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80"
                  alt="Hair styling" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="section-label mb-4">Our Mission</p>
            <h2 className="font-serif text-3xl md:text-4xl text-gray-800 mb-6">
              To reveal every client's most radiant, confident self — sustainably, honestly, and beautifully.
            </h2>
            <p className="text-gray-500 leading-relaxed">
              We measure success not in appointments booked but in clients who leave feeling genuinely transformed —
              equipped with knowledge, products, and a renewed relationship with their own beauty.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-sage-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="section-label mb-3">What We Stand For</p>
            <h2 className="font-serif text-4xl text-gray-800">Our Values</h2>
          </AnimatedSection>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map(({ icon, title, description }) => (
              <motion.div key={title} variants={itemVariants}
                className="bg-white rounded-2xl p-7 hover:shadow-md transition-shadow duration-300">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="font-serif text-lg font-semibold text-gray-800 mb-2">{title}</h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <p className="section-label mb-3">The Team</p>
            <h2 className="font-serif text-4xl text-gray-800">Meet the Experts</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Every member of our team brings deep expertise, genuine passion, and an unwavering commitment to you.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map(({ name, role, bio, img }) => (
              <motion.div key={name} variants={itemVariants} className="group">
                <div className="rounded-2xl overflow-hidden h-64 mb-4">
                  <img src={img} alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-gray-800">{name}</h3>
                <p className="section-label mt-0.5 mb-2">{role}</p>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">{bio}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-sage-500">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <AnimatedSection>
            <h2 className="font-serif text-4xl text-white">Come and Meet Us</h2>
            <p className="text-sage-100/80 leading-relaxed mt-3">
              We would love to welcome you to Lumière. Book a free consultation and experience
              the difference that botanical expertise makes.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Link to="/contact" className="inline-block px-8 py-4 bg-white text-sage-600 font-semibold text-sm rounded-full hover:bg-cream-100 transition-all duration-300">
                Book a Consultation
              </Link>
              <Link to="/products" className="inline-block px-8 py-4 border-2 border-white/60 text-white text-sm font-medium rounded-full hover:border-white hover:bg-white/10 transition-all duration-300">
                Explore Products
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  )
}
