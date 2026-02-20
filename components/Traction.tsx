'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Building2, Droplets } from 'lucide-react'

const metrics = [
  {
    value: '75+',
    label: 'Waitlist Members',
    sublabel: 'and growing daily',
    color: '#FFC400',
    icon: Users,
  },
  {
    value: '8',
    label: 'Pilot Deployments',
    sublabel: 'across residential & commercial',
    color: '#3B82F6',
    icon: Building2,
  },
  {
    value: '40%',
    label: 'Water Saved',
    sublabel: 'average in pilot sites',
    color: '#06B6D4',
    icon: Droplets,
  },
]

const testimonials = [
  {
    quote: 'Our overhead tank was overflowing weekly. TankPulse stopped that completely in the first week. The motor now turns off automatically — it\'s brilliant.',
    author: 'Ramesh K.',
    role: 'Apartment Owner, Bangalore',
    avatar: 'RK',
    color: '#FFC400',
  },
  {
    quote: 'The WaterWise analytics showed us we were consuming 40% more water at night. We detected a hidden pipe leak we had for months. Saved us massively.',
    author: 'Priya M.',
    role: 'Facilities Manager, Chennai',
    avatar: 'PM',
    color: '#3B82F6',
  },
  {
    quote: 'Setup took literally 6 minutes. I was expecting a complicated process but it was easier than installing a camera. App is clean, data is accurate.',
    author: 'Arjun S.',
    role: 'Villa Owner, Hyderabad',
    avatar: 'AS',
    color: '#06B6D4',
  },
]

export default function Traction() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      id="traction"
      className="section-padding section-gradient-top relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-DEFAULT animate-node-pulse inline-block" />
            Traction
          </span>
          <h2 className="heading-section text-white mb-4">
            Early Proof.{' '}
            <span className="text-gradient-yellow">Real Results.</span>
          </h2>
          <p className="body-lg max-w-lg mx-auto">
            We're pre-series. But our pilot data speaks for itself.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 text-center group flex flex-col items-center gap-3"
            >
              <m.icon className="w-10 h-10 mb-2" style={{ color: m.color }} />
              <span
                className="text-4xl md:text-5xl font-black tracking-tight"
                style={{ color: m.color }}
              >
                {m.value}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{m.label}</p>
                <p className="text-xs text-text-secondary mt-0.5">{m.sublabel}</p>
              </div>
              <div className="h-0.5 w-0 group-hover:w-12 rounded-full transition-all duration-500 mx-auto" style={{ background: m.color }} />
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 flex flex-col gap-5 group"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, si) => (
                  <svg key={si} width="14" height="14" viewBox="0 0 14 14" fill="#FFC400">
                    <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.4l-3.7 1.9.7-4.1L1 5.3l4.2-.7L7 1z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-text-secondary leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-navy-DEFAULT"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-text-secondary">{t.role}</p>
                </div>
              </div>

              <div className="h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500" style={{ background: `linear-gradient(90deg, ${t.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>

        {/* Press / logos placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-text-secondary tracking-widest uppercase mb-6 font-medium">As Seen In</p>
          <div className="flex flex-wrap gap-8 justify-center items-center">
            {['YourStory', 'Inc42', 'Startup India', 'TechSparks', 'ProductHunt'].map((name, i) => (
              <span key={i} className="text-sm font-semibold text-white/20 hover:text-white/50 transition-colors cursor-default tracking-wide">
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
