import { Link } from 'react-router-dom'
import AnimatedSection from '../ui/AnimatedSection'

export default function CTA() {
  return (
    <section className="relative py-28 overflow-hidden bg-sage-500">
      {/* Decorative rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sage-400 opacity-30" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-sage-600 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <AnimatedSection className="space-y-7">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-sage-100/70">
            Limited Appointments Available
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Ready for Your
            <span className="block italic font-light">Transformation?</span>
          </h2>
          <p className="font-sans text-sage-100/80 text-lg leading-relaxed max-w-xl mx-auto">
            Book your personalised consultation today and let our experts craft a
            beauty experience as unique as you are.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-sage-600 font-sans font-semibold text-sm tracking-wide rounded-full
                         transition-all duration-300 hover:bg-cream-100 hover:shadow-xl hover:-translate-y-0.5"
            >
              Book an Appointment
            </Link>
            <Link
              to="/products"
              className="inline-block px-8 py-4 border-2 border-white/60 text-white font-sans font-medium text-sm tracking-wide rounded-full
                         transition-all duration-300 hover:border-white hover:bg-white/10 hover:-translate-y-0.5"
            >
              Browse Products
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 pt-4 text-sage-100/60 text-xs font-sans">
            {['✓ Free first consultation', '✓ No cancellation fee within 24 h', '✓ Certified organic products'].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
