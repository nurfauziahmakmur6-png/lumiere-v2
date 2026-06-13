import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition'
import AnimatedSection from '../components/ui/AnimatedSection'
import StaggerContainer, { itemVariants } from '../components/ui/StaggerContainer'
import { POSTS } from '../data/blog'

const CATEGORIES = ['All', 'Hair Care', 'Scalp Health', 'Skincare', 'Colour']

export default function Blog() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? POSTS : POSTS.filter((p) => p.category === active)
  const [featured, ...rest] = filtered

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-cream-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="section-label mb-3">The Lumière Edit</p>
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 leading-tight">Beauty Journal</h1>
            <p className="mt-5 text-gray-500 leading-relaxed">
              Expert guides, ingredient deep-dives, and styling wisdom from our team of specialists —
              so you can make informed, confident choices for your hair and skin.
            </p>
          </AnimatedSection>

          {/* Filter */}
          <AnimatedSection delay={0.15} className="flex flex-wrap justify-center gap-3 mt-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all duration-200 ${
                  active === cat
                    ? 'bg-sage-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-sage-100 hover:text-sage-600 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* Featured post */}
          {featured && (
            <AnimatedSection className="mb-14">
              <div className="grid md:grid-cols-5 gap-8 bg-white rounded-3xl overflow-hidden shadow-sm group hover:shadow-md transition-shadow duration-300">
                {/* Image */}
                <div className="md:col-span-3 overflow-hidden h-64 md:h-auto">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6 }}
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Content */}
                <div className="md:col-span-2 p-8 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="section-label">{featured.category}</span>
                    <span className="text-gray-300">·</span>
                    <span className="font-sans text-xs text-gray-400">{featured.readTime} read</span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-gray-800 leading-snug">{featured.title}</h2>
                  <p className="font-sans text-sm text-gray-500 leading-relaxed">{featured.excerpt}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-sage-200 flex items-center justify-center text-sage-600 font-serif text-xs font-bold">
                        {featured.author.name[0]}
                      </div>
                      <div>
                        <p className="font-sans text-xs font-semibold text-gray-700">{featured.author.name}</p>
                        <p className="font-sans text-xs text-gray-400">{featured.date}</p>
                      </div>
                    </div>
                    <Link
                      to={`/blog`}
                      className="font-sans text-sm text-sage-500 font-medium hover:text-sage-600 transition-colors"
                    >
                      Read →
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Post grid */}
          {rest.length > 0 && (
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((post) => (
                <motion.article
                  key={post.id}
                  variants={itemVariants}
                  className="card group flex flex-col"
                >
                  <div className="overflow-hidden h-48">
                    <motion.img
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.5 }}
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="section-label">{post.category}</span>
                      <span className="text-gray-300 text-xs">·</span>
                      <span className="font-sans text-xs text-gray-400">{post.readTime} read</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-gray-800 leading-snug mb-2 flex-1">
                      {post.title}
                    </h3>
                    <p className="font-sans text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-cream-200 pt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-sage-100 flex items-center justify-center text-sage-500 font-serif text-xs font-bold">
                          {post.author.name[0]}
                        </div>
                        <span className="font-sans text-xs text-gray-500">{post.author.name}</span>
                      </div>
                      <Link
                        to={`/blog`}
                        className="font-sans text-xs text-sage-500 font-medium hover:text-sage-600 transition-colors"
                      >
                        Read →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </StaggerContainer>
          )}

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-20">No posts in this category yet.</p>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-sage-100">
        <div className="max-w-xl mx-auto px-6 text-center space-y-6">
          <AnimatedSection>
            <p className="section-label mb-3">Stay in the Know</p>
            <h2 className="font-serif text-3xl text-gray-800">Join the Lumière Edit</h2>
            <p className="text-gray-500 mt-3">
              Twice-monthly beauty wisdom, exclusive offers, and first access to new products — direct to your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-3 mt-8 max-w-sm mx-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="input-field flex-1"
                required
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
            <p className="font-sans text-xs text-gray-400 mt-3">No spam. Unsubscribe at any time.</p>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  )
}
