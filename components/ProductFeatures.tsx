'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.4"/>
      </svg>
    ),
    label: 'Real-Time Monitoring',
    title: 'Live Level Intelligence',
    desc: 'Sub-second sensor readings stream directly to your dashboard. Know your exact water level at all times — down to the millimeter.',
    accent: '#FFC400',
    glow: 'rgba(255,196,0,0.15)',
    badge: 'Core Feature',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 11h6M11 8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'AI Anomaly Detection',
    title: 'Predicts Problems Early',
    desc: 'Our ML models learn your consumption patterns and catch leaks, overflows, and usage spikes before they become costly issues.',
    accent: '#3B82F6',
    glow: 'rgba(59,130,246,0.15)',
    badge: 'AI Powered',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="11" width="4" height="9" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="7" width="4" height="13" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="17" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 7l7-4 7 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Predictive Analytics',
    title: 'WaterWise Intelligence',
    desc: 'Advanced time-series forecasting predicts when your tank will empty. Plan refills days in advance with 94% accuracy.',
    accent: '#06B6D4',
    glow: 'rgba(6,182,212,0.15)',
    badge: 'Analytics',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5.636 5.636l2.829 2.829M15.536 15.536l2.829 2.829M5.636 18.364l2.829-2.829M15.536 8.464l2.829-2.829" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    label: 'Autonomous Motor Control',
    title: 'Self-Managing System',
    desc: 'Set thresholds once. TankPulse automatically triggers your motor when levels drop low and cuts it when full. Zero manual intervention.',
    accent: '#FFC400',
    glow: 'rgba(255,196,0,0.12)',
    badge: 'Automation',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 1v7M10 1v7M14 1v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Smart Alerts',
    title: 'Instant Notifications',
    desc: 'Push alerts via WhatsApp, SMS, and app when your tank needs attention. Critical events wake you up. Routine updates stay silent.',
    accent: '#3B82F6',
    glow: 'rgba(59,130,246,0.12)',
    badge: 'Notifications',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 7h6M9 11h6M9 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="4" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14.5 16l1 1 2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Multi-Tank Dashboard',
    title: 'Full Fleet Control',
    desc: 'Manage multiple tanks across multiple properties from one dashboard. Monitor, compare, and optimize your entire water infrastructure.',
    accent: '#06B6D4',
    glow: 'rgba(6,182,212,0.12)',
    badge: 'Enterprise',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function ProductFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      id="product"
      className="section-padding section-gradient-top relative overflow-hidden"
    >
      {/* Glow accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,196,0,0.2), transparent)' }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,196,0,0.06) 0%, transparent 70%)', filter: 'blur(20px)' }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-DEFAULT" />
            Product Capabilities
          </span>
          <h2 className="heading-section text-white mb-4">
            Intelligence Built Into{' '}
            <span className="text-gradient-yellow">Every Drop</span>
          </h2>
          <p className="body-lg max-w-xl mx-auto">
            Six layers of AI-powered water intelligence. From raw sensor data to autonomous decisions — TankPulse handles it all.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="glass-card p-6 group relative overflow-hidden cursor-default"
            >
              {/* Inner gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${f.glow} 0%, transparent 60%)` }}
              />

              {/* Shimmer beam on hover */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                <div
                  className="absolute top-0 -left-full w-1/2 h-full opacity-0 group-hover:opacity-100 group-hover:animate-beam"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)' }}
                />
              </div>

              <div className="relative z-10 flex flex-col gap-4">
                {/* Icon + badge row */}
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `${f.glow}`,
                      border: `1px solid ${f.accent}25`,
                      color: f.accent,
                    }}
                  >
                    {f.icon}
                  </div>
                  <span
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide"
                    style={{
                      background: `${f.glow}`,
                      color: f.accent,
                      border: `1px solid ${f.accent}30`,
                    }}
                  >
                    {f.badge}
                  </span>
                </div>

                {/* Text */}
                <div>
                  <p className="text-[11px] font-semibold tracking-widest uppercase mb-1.5" style={{ color: f.accent }}>
                    {f.label}
                  </p>
                  <h3 className="heading-card text-white mb-2 group-hover:text-white transition-colors">
                    {f.title}
                  </h3>
                  <p className="body-md text-sm">{f.desc}</p>
                </div>

                {/* Bottom indicator */}
                <div
                  className="h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl"
          style={{
            background: 'rgba(255,196,0,0.04)',
            border: '1px solid rgba(255,196,0,0.1)',
          }}
        >
          <div>
            <p className="text-white font-semibold text-lg">Ready to see it in action?</p>
            <p className="text-text-secondary text-sm mt-1">Join 200+ early adopters already on the waitlist.</p>
          </div>
          <a href="#contact" className="btn-primary flex-shrink-0">
            Get Early Access
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
