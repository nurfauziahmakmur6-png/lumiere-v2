import PageTransition from '../components/ui/PageTransition'
import Hero            from '../components/home/Hero'
import Features        from '../components/home/Features'
import Stats           from '../components/home/Stats'
import Steps           from '../components/home/Steps'
import FeaturedProducts from '../components/home/FeaturedProducts'
import Testimonials    from '../components/home/Testimonials'
import CTA             from '../components/home/CTA'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Features />
      <Stats />
      <Steps />
      <FeaturedProducts />
      <Testimonials />
      <CTA />
    </PageTransition>
  )
}
