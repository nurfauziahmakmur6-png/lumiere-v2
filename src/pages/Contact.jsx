import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/ui/PageTransition'
import AnimatedSection from '../components/ui/AnimatedSection'

const SERVICES = [
  'Signature Colour & Cut',
  'Glow Facial Ritual',
  'Scalp Treatment',
  'Curl Consultation',
  'Bridal Package',
  'Product Advice',
  'Other',
]

const INFO = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Studio Address',
    value: '14 Blossom Lane, Marylebone, London W1U 2QP',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+44 20 0000 0000',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@lumierebeauty.com',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Opening Hours',
    value: 'Tue – Sat: 9:00 – 19:00  ·  Sun: 10:00 – 16:00',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Static site — no backend. Show success UI only.
    setSent(true)
  }

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-16 bg-cream-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedSection>
            <p className="section-label mb-3">Get in Touch</p>
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 leading-tight">Book an Appointment</h1>
            <p className="mt-5 text-gray-500 leading-relaxed">
              Fill in the form below and a member of our team will reach out within one business day
              to confirm your appointment or answer any questions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-14">

          {/* Form — spans 3 cols */}
          <AnimatedSection className="lg:col-span-3">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-5"
              >
                <div className="w-20 h-20 rounded-full bg-sage-100 flex items-center justify-center mx-auto">
                  <svg className="w-9 h-9 text-sage-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-serif text-3xl text-gray-800">Message Sent!</h2>
                <p className="font-sans text-gray-500 max-w-sm mx-auto">
                  Thank you, <strong>{form.name}</strong>. We will be in touch within one business
                  day to confirm your booking.
                </p>
                <button
                  onClick={() => { setForm({ name: '', email: '', service: '', message: '' }); setSent(false) }}
                  className="btn-outline mt-4"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="font-serif text-2xl text-gray-800 mb-6">Booking Request</h2>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5" htmlFor="name">
                      Full Name <span className="text-sage-500">*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5" htmlFor="email">
                      Email Address <span className="text-sage-500">*</span>
                    </label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5" htmlFor="service">
                    Service of Interest
                  </label>
                  <select
                    id="service" name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-gray-600 mb-1.5" htmlFor="message">
                    Message <span className="text-sage-500">*</span>
                  </label>
                  <textarea
                    id="message" name="message" rows={5} required
                    placeholder="Tell us about your hair or skin goals, preferred dates, or any questions you have…"
                    value={form.message}
                    onChange={handleChange}
                    className="input-field resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-4 text-base"
                >
                  Send Booking Request
                </motion.button>

                <p className="font-sans text-xs text-gray-400 text-center pt-1">
                  We will never share your details. Privacy policy applies.
                </p>
              </form>
            )}
          </AnimatedSection>

          {/* Info — spans 2 cols */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection delay={0.1}>
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-gray-800">Studio Information</h2>
                {INFO.map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center text-sage-500 shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-gray-500 mb-0.5">{label}</p>
                      <p className="font-sans text-sm text-gray-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Map placeholder */}
            <AnimatedSection delay={0.2}>
              <div className="rounded-2xl overflow-hidden h-56 bg-sage-100 flex items-center justify-center shadow-sm">
                <div className="text-center text-sage-400 space-y-2">
                  <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="font-sans text-sm">Map placeholder</p>
                  <p className="font-sans text-xs opacity-60">Replace with your Google Maps embed</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
