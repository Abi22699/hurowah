'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: '#0B1220' }}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,196,0,0.07) 0%, rgba(59,130,246,0.05) 40%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Animated ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[200, 300, 400].map((size, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-yellow-DEFAULT/5"
            style={{
              width: size,
              height: size,
              top: -size / 2,
              left: -size / 2,
            }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
          />
        ))}
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Label */}
          <div className="flex justify-center mb-6">
            <span className="tag-label">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-DEFAULT animate-node-pulse inline-block" />
              Limited Early Access
            </span>
          </div>

          {/* Headline */}
          <h2 className="heading-section text-white mb-5">
            Be the First to Experience{' '}
            <span className="text-gradient-yellow block mt-1">AI Water Management</span>
          </h2>

          <p className="body-lg mb-10">
            Join 200+ homeowners and facility managers who&apos;ve already signed up. We&apos;re rolling out to first batches now — save your spot.
          </p>

          {/* Email form */}
          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-3 justify-center mb-8"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 max-w-sm px-5 py-3.5 rounded-full text-sm font-medium placeholder-text-secondary/60 text-white outline-none transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid rgba(255,196,0,0.4)'
                  e.target.style.boxShadow = '0 0 20px rgba(255,196,0,0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(255,255,255,0.1)'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <button type="submit" className="btn-primary flex-shrink-0">
                Request Access
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3 mb-8 py-4"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: 'rgba(255,196,0,0.15)', border: '1px solid rgba(255,196,0,0.3)' }}
              >
                <CheckCircle2 className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-lg font-semibold text-white">You&apos;re on the list!</p>
              <p className="text-sm text-text-secondary">We&apos;ll reach out at <span className="text-yellow-DEFAULT">{email}</span> when your batch is ready.</p>
            </motion.div>
          )}

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-text-secondary">
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              No spam, ever
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Cancel anytime
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Free pilot program
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
