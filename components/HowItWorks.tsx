'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    number: '01',
    label: 'Install Device',
    title: 'Clip. Connect. Done.',
    desc: 'Attach the TankPulse sensor to any standard tank in under 5 minutes. No plumbing. No wiring expertise needed. Just clip and connect to WiFi.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="8" width="20" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11 8V6a5 5 0 0 1 10 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="17" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 14v-3M16 20v-3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    color: '#FFC400',
    detail: 'Ultrasonic sensor + ESP32 chipset',
  },
  {
    number: '02',
    label: 'AI Calibration',
    title: 'AI Learns Your Tank',
    desc: 'In 24 hours, TankPulse\'s models calibrate to your exact tank geometry, consumption patterns, and local water supply schedule.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
        <circle cx="16" cy="16" r="2" fill="currentColor"/>
        <path d="M16 6v3M16 23v3M6 16h3M23 16h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#3B82F6',
    detail: 'ML model trains on your usage data',
  },
  {
    number: '03',
    label: 'Live Dashboard',
    title: 'Your Water, Visualized',
    desc: 'Watch real-time level graphs, historical trends, and predictive forecasts in the WaterWise dashboard. Beautiful data, actionable insights.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 11h24" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
        <path d="M9 18l4-4 4 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 27h8M16 24v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#06B6D4',
    detail: 'Web + mobile dashboard, 60fps charts',
  },
  {
    number: '04',
    label: 'Auto Motor Control',
    title: 'Fully Autonomous',
    desc: 'When levels hit your threshold, TankPulse triggers the motor. When the tank is full, it cuts off. Your water management, fully automated.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M23 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="16" r="1.5" fill="currentColor"/>
      </svg>
    ),
    color: '#FFC400',
    detail: 'Relay module + smart threshold engine',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="section-padding section-gradient-bottom relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-data animate-node-pulse inline-block" style={{ backgroundColor: '#3B82F6' }} />
            How It Works
          </span>
          <h2 className="heading-section text-white mb-4">
            From Box to{' '}
            <span className="text-gradient-blue">Intelligence</span>
            {' '}in 24h
          </h2>
          <p className="body-lg max-w-xl mx-auto">
            Four steps from hardware install to fully autonomous water management.
          </p>
        </motion.div>

        {/* Steps — Desktop timeline */}
        <div className="hidden lg:block">
          {/* Progress line */}
          <div className="relative mb-12">
            <div className="absolute top-8 left-0 right-0 h-px bg-white/5" />
            <motion.div
              className="absolute top-8 left-0 h-px"
              style={{ background: 'linear-gradient(90deg, #FFC400, #3B82F6, #06B6D4)' }}
              initial={{ width: '0%' }}
              animate={isInView ? { width: `${((activeStep + 1) / steps.length) * 100}%` } : { width: '0%' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="grid grid-cols-4 gap-6 relative z-10">
              {steps.map((step, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-3 group cursor-pointer"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-400"
                    style={{
                      background: i <= activeStep ? `${step.color}15` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${i <= activeStep ? step.color + '40' : 'rgba(255,255,255,0.08)'}`,
                      color: i <= activeStep ? step.color : '#6B7280',
                      boxShadow: i === activeStep ? `0 0 20px ${step.color}25` : 'none',
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="text-xs font-semibold tracking-wide uppercase"
                    style={{ color: i <= activeStep ? step.color : '#6B7280' }}
                  >
                    {step.number}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Active Step Detail */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card p-8 md:p-10"
          >
            <div className="grid grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: steps[activeStep].color }}>
                  Step {steps[activeStep].number} — {steps[activeStep].label}
                </p>
                <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                  {steps[activeStep].title}
                </h3>
                <p className="body-lg mb-6">{steps[activeStep].desc}</p>
                <div className="flex items-center gap-2 text-sm">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-node-pulse"
                    style={{ backgroundColor: steps[activeStep].color }}
                  />
                  <span className="text-text-secondary font-medium">{steps[activeStep].detail}</span>
                </div>
              </div>
              <div className="flex justify-center items-center">
                <div
                  className="w-48 h-48 rounded-3xl flex items-center justify-center animate-float"
                  style={{
                    background: `radial-gradient(circle, ${steps[activeStep].color}15 0%, ${steps[activeStep].color}05 60%, transparent 100%)`,
                    border: `1px solid ${steps[activeStep].color}20`,
                    color: steps[activeStep].color,
                  }}
                >
                  <div className="scale-[2.5] opacity-70">{steps[activeStep].icon}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step navigation dots */}
          <div className="flex justify-center gap-2 mt-6">
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === activeStep ? '32px' : '8px',
                  background: i === activeStep ? step.color : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Mobile — Stacked cards */}
        <div className="lg:hidden flex flex-col gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 flex gap-5 items-start"
            >
              <div
                className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{
                  background: `${step.color}15`,
                  border: `1px solid ${step.color}30`,
                  color: step.color,
                }}
              >
                <div className="scale-75">{step.icon}</div>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: step.color }}>
                  Step {step.number}
                </p>
                <h3 className="text-lg font-bold text-white mb-1.5">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
