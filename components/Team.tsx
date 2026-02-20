'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const team = [
  {
    name: 'Mohammad Ibrahim Roshan',
    designation: 'CEO & Co-Founder',
    expertise: 'Visionary leader driving water intelligence transformation',
    image: '/images/Roshan1.jpg',
    accentColor: '#FFC400',
  },
  {
    name: 'Hibha Thasleem',
    designation: 'COO & Co-Founder',
    expertise: 'Operations strategist scaling sustainable solutions',
    image: '/images/hibha1.jpg',
    accentColor: '#3B82F6',
  },
  {
    name: 'Balamurugan',
    designation: 'CTO & Co-Founder',
    expertise: 'Tech architect specializing in AI, IoT & Data Analytics',
    image: '/images/balamurugan1.jpg',
    accentColor: '#8B5CF6',
  },
  {
    name: 'Sri Sanjay',
    designation: 'CPO & Co-Founder',
    expertise: 'Product innovator crafting user-centric solutions',
    image: '/images/sanjay1.jpg',
    accentColor: '#06B6D4',
  },
  {
    name: 'Manoj Kumar',
    designation: 'Head of Mechatronics',
    expertise: 'Mechatronics engineer building integrated systems',
    image: '/images/Manoj.jpg',
    accentColor: '#10B981',
  },
  {
    name: 'Grahesh',
    designation: 'CIO',
    expertise: 'Information systems strategist for scalable tech',
    image: '/images/grahesh1.jpg',
    accentColor: '#F59E0B',
  },
]

function TeamCard({ member, index, isInView }: { member: typeof team[0]; index: number; isInView: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="relative group"
    >
      <div
        className="relative p-6 h-full rounded-2xl flex flex-col gap-5 overflow-hidden"
        style={{
          background: hovered
            ? `linear-gradient(145deg, rgba(17,24,39,0.97) 0%, rgba(${hexToRgb(member.accentColor)},0.05) 100%)`
            : 'rgba(255,255,255,0.025)',
          border: `1px solid ${hovered ? member.accentColor + '35' : 'rgba(255,255,255,0.07)'}`,
          boxShadow: hovered
            ? `0 24px 48px rgba(0,0,0,0.4), 0 0 32px rgba(${hexToRgb(member.accentColor)},0.12)`
            : '0 4px 20px rgba(0,0,0,0.18)',
          backdropFilter: 'blur(12px)',
          transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Shimmer on hover */}
        {hovered && (
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${member.accentColor} 0%, transparent 60%)`,
            }}
          />
        )}

        {/* Profile image + name row */}
        <div className="flex items-center gap-4">
          {/* Circular image */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden"
            style={{
              border: `2px solid ${member.accentColor}40`,
              boxShadow: hovered ? `0 0 20px ${member.accentColor}30` : 'none',
              transition: 'box-shadow 0.35s ease',
            }}
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
            />
            {/* Inner ring */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: `1px solid ${member.accentColor}${hovered ? '50' : '00'}`,
                transform: 'scale(1.12)',
                transition: 'border-color 0.35s ease',
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-white leading-tight truncate">{member.name}</h3>
            <p className="text-xs font-semibold mt-0.5" style={{ color: member.accentColor }}>
              {member.designation}
            </p>
          </div>
        </div>

        {/* Expertise */}
        <p className="text-sm text-text-secondary leading-relaxed" style={{ color: 'rgba(255,255,255,0.62)' }}>
          {member.expertise}
        </p>

        {/* Bottom accent */}
        <div
          className="h-0.5 rounded-full mt-auto transition-all duration-500"
          style={{
            background: `linear-gradient(90deg, ${member.accentColor}, transparent)`,
            width: hovered ? '100%' : '40px',
          }}
        />
      </div>
    </motion.div>
  )
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}

export default function Team() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      id="team"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0B1220 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,196,0,0.3), transparent)' }} />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-DEFAULT inline-block" />
            The Team
          </span>
          <h2 className="heading-section text-white mb-4">
            Built by Specialists.{' '}
            <span className="text-gradient-yellow">Driven by Mission.</span>
          </h2>
          <p className="body-lg max-w-xl mx-auto">
            A precision team across hardware, AI, software, and field operations — united by a single goal: intelligent water infrastructure for everyone.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={i} member={member} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-14"
        >
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl"
            style={{ background: 'rgba(255,196,0,0.05)', border: '1px solid rgba(255,196,0,0.12)' }}
          >
            <span className="text-sm text-text-secondary">
              We're growing the team.{' '}
              <a href="#contact" className="text-yellow-DEFAULT hover:underline font-semibold">
                Join the mission →
              </a>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
