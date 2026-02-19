'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ── AI Core Network Canvas ── */
function AINetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    // Flow particles
    type Particle = { x: number; y: number; tx: number; ty: number; progress: number; speed: number; color: string }
    let particles: Particle[] = []

    const draw = (timestamp: number) => {
      const t = timestamp / 1000
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      const cx = W / 2
      const cy = H / 2

      // ── Layer 1: TankPulse AI Core ──
      const coreR = Math.min(W, H) * 0.14
      const coreX = cx
      const coreY = cy

      // ── Layer 2: Tank Types (Ring 1) ──
      const ring1R = Math.min(W, H) * 0.38
      const tankNodes = [
        { label: 'Residential', icon: '🏠', angle: -90, color: '#3B82F6' },
        { label: 'Commercial',  icon: '🏢', angle: -10, color: '#06B6D4' },
        { label: 'Industrial',  icon: '🏭', angle: 70,  color: '#8B5CF6' },
        { label: 'Municipal',   icon: '🏛️', angle: 150, color: '#06B6D4' },
        { label: 'Hotels',      icon: '🏨', angle: 210, color: '#3B82F6' },
      ]

      // ── Layer 3: Vendor Network (Ring 2) ──
      const ring2R = Math.min(W, H) * 0.53
      const vendorNodes = [
        { label: 'Dispatch',   icon: '🚗', angle: -135, color: '#FFC400' },
        { label: 'Inspection', icon: '🔍', angle: -45,  color: '#10B981' },
        { label: 'Repair',     icon: '🔧', angle: 45,   color: '#FFC400' },
        { label: 'Audit',      icon: '📊', angle: 135,  color: '#10B981' },
      ]

      const toRad = (deg: number) => (deg * Math.PI) / 180

      const getTankPos = (node: typeof tankNodes[0]) => ({
        x: cx + Math.cos(toRad(node.angle)) * ring1R,
        y: cy + Math.sin(toRad(node.angle)) * ring1R,
      })

      const getVendorPos = (node: typeof vendorNodes[0]) => ({
        x: cx + Math.cos(toRad(node.angle)) * ring2R,
        y: cy + Math.sin(toRad(node.angle)) * ring2R,
      })

      // ── Background radial gradient ──
      const bgGrd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.6)
      bgGrd.addColorStop(0, 'rgba(255,196,0,0.04)')
      bgGrd.addColorStop(0.5, 'rgba(59,130,246,0.03)')
      bgGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = bgGrd
      ctx.fillRect(0, 0, W, H)

      // ── Ring 1 orbit circle (subtle) ──
      ctx.beginPath()
      ctx.arc(cx, cy, ring1R, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 8])
      ctx.stroke()
      ctx.setLineDash([])

      // ── Ring 2 orbit circle (subtle) ──
      ctx.beginPath()
      ctx.arc(cx, cy, ring2R, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255,255,255,0.025)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 12])
      ctx.stroke()
      ctx.setLineDash([])

      // ── Draw connections: Core → Tank nodes ──
      tankNodes.forEach((tn, i) => {
        const tp = getTankPos(tn)
        const phase = ((t * 0.6) + i * 0.2) % 1
        const gr = ctx.createLinearGradient(coreX, coreY, tp.x, tp.y)
        gr.addColorStop(0, `${tn.color}80`)
        gr.addColorStop(1, `${tn.color}20`)
        ctx.beginPath()
        ctx.moveTo(coreX, coreY)
        ctx.lineTo(tp.x, tp.y)
        ctx.strokeStyle = gr
        ctx.lineWidth = 1.2
        ctx.stroke()

        // Traveling dot Core→Tank
        const dx = coreX + (tp.x - coreX) * phase
        const dy = coreY + (tp.y - coreY) * phase
        const dGrd = ctx.createRadialGradient(dx, dy, 0, dx, dy, 5)
        dGrd.addColorStop(0, tn.color)
        dGrd.addColorStop(1, 'transparent')
        ctx.fillStyle = dGrd
        ctx.beginPath()
        ctx.arc(dx, dy, 5, 0, Math.PI * 2)
        ctx.fill()
      })

      // ── Draw connections: Tank → Vendor nodes ──
      vendorNodes.forEach((vn, vi) => {
        const vp = getVendorPos(vn)
        // Connect each vendor to nearest tank nodes
        const linked = [tankNodes[vi % tankNodes.length], tankNodes[(vi + 1) % tankNodes.length]]
        linked.forEach((tn) => {
          const tp = getTankPos(tn)
          const phase2 = ((t * 0.5) + vi * 0.3) % 1
          ctx.beginPath()
          ctx.moveTo(tp.x, tp.y)
          ctx.lineTo(vp.x, vp.y)
          ctx.setLineDash([3, 7])
          ctx.strokeStyle = `${vn.color}25`
          ctx.lineWidth = 1
          ctx.stroke()
          ctx.setLineDash([])

          // Traveling dot Tank→Vendor
          const dx2 = tp.x + (vp.x - tp.x) * phase2
          const dy2 = tp.y + (vp.y - tp.y) * phase2
          const d2Grd = ctx.createRadialGradient(dx2, dy2, 0, dx2, dy2, 3)
          d2Grd.addColorStop(0, vn.color)
          d2Grd.addColorStop(1, 'transparent')
          ctx.fillStyle = d2Grd
          ctx.beginPath()
          ctx.arc(dx2, dy2, 3, 0, Math.PI * 2)
          ctx.fill()
        })
      })

      // ── Draw Vendor Nodes (Layer 3) ──
      vendorNodes.forEach((vn) => {
        const vp = getVendorPos(vn)
        const pulse = (Math.sin(t * 1.4 + vendorNodes.indexOf(vn) * 1.2) + 1) / 2
        const r = 20

        const grd = ctx.createRadialGradient(vp.x, vp.y, 0, vp.x, vp.y, 34 + pulse * 8)
        grd.addColorStop(0, `${vn.color}30`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(vp.x, vp.y, 34 + pulse * 8, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(vp.x, vp.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(11,18,32,0.95)`
        ctx.fill()
        ctx.strokeStyle = `${vn.color}${Math.round(120 + pulse * 80).toString(16)}`
        ctx.lineWidth = 1.5
        ctx.stroke()

        ctx.font = '13px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(vn.icon, vp.x, vp.y)

        // Label
        ctx.fillStyle = 'rgba(255,255,255,0.85)'
        ctx.font = 'bold 9px Inter, sans-serif'
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(vn.label, vp.x, vp.y + r + 14)
      })

      // ── Draw Tank Type Nodes (Layer 2) ──
      tankNodes.forEach((tn) => {
        const tp = getTankPos(tn)
        const pulse = (Math.sin(t * 1.1 + tankNodes.indexOf(tn) * 0.9) + 1) / 2
        const r = 26

        const grd = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, 42 + pulse * 10)
        grd.addColorStop(0, `${tn.color}35`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(tp.x, tp.y, 42 + pulse * 10, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(tp.x, tp.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(11,18,32,0.95)`
        ctx.fill()
        ctx.strokeStyle = tn.color
        ctx.lineWidth = 1.8
        ctx.stroke()

        ctx.font = '14px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(tn.icon, tp.x, tp.y)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = 'bold 9px Inter, sans-serif'
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(tn.label, tp.x, tp.y + r + 14)
      })

      // ── Draw AI Core (Layer 1 — center) ──
      const corePulse = (Math.sin(t * 0.8) + 1) / 2

      // Outer glow
      const coreGrd = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, coreR * 2.2 + corePulse * 12)
      coreGrd.addColorStop(0, 'rgba(255,196,0,0.22)')
      coreGrd.addColorStop(0.4, 'rgba(255,196,0,0.08)')
      coreGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = coreGrd
      ctx.beginPath()
      ctx.arc(coreX, coreY, coreR * 2.2 + corePulse * 12, 0, Math.PI * 2)
      ctx.fill()

      // Pulsing outer ring
      ctx.beginPath()
      ctx.arc(coreX, coreY, coreR + 8 + corePulse * 6, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,196,0,${0.15 + corePulse * 0.25})`
      ctx.lineWidth = 1
      ctx.stroke()

      // Octagon core body — scaled up
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 8
        const x = coreX + Math.cos(a) * coreR
        const y = coreY + Math.sin(a) * coreR
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      const coreFill = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, coreR)
      coreFill.addColorStop(0, 'rgba(30,42,65,1)')
      coreFill.addColorStop(1, 'rgba(15,22,40,1)')
      ctx.fillStyle = coreFill
      ctx.fill()
      ctx.strokeStyle = `rgba(255,196,0,${0.6 + corePulse * 0.4})`
      ctx.lineWidth = 2.5
      ctx.stroke()

      // Inner circuit lines
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(coreX, coreY)
        ctx.lineTo(coreX + Math.cos(a) * coreR * 0.55, coreY + Math.sin(a) * coreR * 0.55)
        ctx.strokeStyle = `rgba(255,196,0,${0.2 + corePulse * 0.2})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Center dot
      const dotGrd = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, coreR * 0.3)
      dotGrd.addColorStop(0, '#FFC400')
      dotGrd.addColorStop(1, 'rgba(255,196,0,0)')
      ctx.fillStyle = dotGrd
      ctx.beginPath()
      ctx.arc(coreX, coreY, coreR * 0.3, 0, Math.PI * 2)
      ctx.fill()

      // Core label
      ctx.fillStyle = '#FFC400'
      ctx.font = 'bold 10px Inter, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('AI CORE', coreX, coreY - 5)
      ctx.fillStyle = 'rgba(255,255,255,0.7)'
      ctx.font = '600 8px Inter, sans-serif'
      ctx.fillText('TankPulse', coreX, coreY + 7)
      ctx.textBaseline = 'alphabetic'

      // Signal rings from top of core (antenna)
      for (let i = 0; i < 3; i++) {
        const phase = ((t * 1.2) + i * 0.45) % 1.35
        const ringR2 = phase * 28
        const alpha2 = Math.max(0, 1 - phase / 1.35)
        ctx.beginPath()
        ctx.arc(coreX, coreY - coreR - 5, ringR2, Math.PI, 0)
        ctx.strokeStyle = `rgba(255,196,0,${alpha2 * 0.5})`
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
}

/* ── Stats ── */
const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<2s',   label: 'Alert Latency' },
  { value: '40%',   label: 'Water Saved' },
]

const scrollingBadges = [
  '⚡ Real-time Monitoring',
  '🤖 AI Anomaly Detection',
  '💧 WaterWise Analytics',
  '🔋 Motor Auto-Control',
  '📊 Predictive Insights',
  '🌐 Cloud Dashboard',
  '📱 Mobile App',
  '🔔 Smart Alerts',
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col overflow-hidden hero-gradient-bg"
      id="home"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,196,0,0.07) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Main Hero Content */}
      <motion.div
        style={{ y: heroY }}
        className="flex-1 flex items-center relative z-10 pt-20 pb-8"
      >
        <div className="section-container w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-8 items-center">

            {/* ── LEFT SIDE ── */}
            <div className="flex flex-col gap-6 lg:gap-8 self-center">
              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="tag-label">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-DEFAULT animate-node-pulse inline-block" />
                  Infrastructure Intelligence Platform
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="heading-hero text-white"
              >
                The Brain{' '}
                <br />
                <span className="text-gradient-yellow">Inside Every Tank.</span>
              </motion.h1>

              {/* Subtext */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-2"
              >
                <p className="body-lg max-w-lg font-semibold text-white/90">
                  One device. Any tank. Full infrastructure intelligence.
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 mt-1">
                  {['Detect', 'Dispatch', 'Resolve', 'Improve'].map((word, i) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="text-sm font-bold tracking-wide"
                      style={{ color: '#FFC400' }}
                    >
                      {word}.
                    </motion.span>
                  ))}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed max-w-lg mt-2">
                  TankPulse embeds AI intelligence directly into your water infrastructure. Real-time level tracking, predictive alerts, and autonomous vendor dispatch — all from one device.
                </p>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3"
              >
                <a href="#contact" className="btn-primary">
                  Request Early Access
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#how-it-works" className="btn-secondary">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
                  </svg>
                  See How It Works
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-8 pt-2"
              >
                {stats.map((s, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    <span className="text-2xl font-bold text-white tracking-tight">{s.value}</span>
                    <span className="text-xs text-text-secondary font-medium">{s.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT SIDE — AI Network Visualization ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center items-center"
            >
              <div className="relative w-full" style={{ height: 'calc(100svh - 160px)', minHeight: '580px', maxHeight: '800px' }}>
                {/* Outer ambient glow */}
                <div className="absolute inset-0 rounded-full opacity-15 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(255,196,0,0.3) 0%, rgba(59,130,246,0.15) 50%, transparent 75%)',
                    filter: 'blur(40px)',
                  }}
                />

                {/* Canvas */}
                <div className="absolute inset-0">
                  <AINetworkCanvas />
                </div>

                {/* Layer labels */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                  {[
                    { label: 'Layer 1 — AI Core', color: '#FFC400' },
                    { label: 'Layer 2 — Tank Types', color: '#3B82F6' },
                    { label: 'Layer 3 — Vendor Network', color: '#10B981' },
                  ].map((lyr, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: lyr.color }} />
                      <span className="text-[9px] font-bold tracking-wide" style={{ color: lyr.color }}>{lyr.label}</span>
                    </div>
                  ))}
                </div>

                {/* Flow direction label */}
                <div
                  className="absolute bottom-4 left-0 right-0 flex justify-center pointer-events-none"
                >
                  <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ background: 'rgba(255,196,0,0.08)', border: '1px solid rgba(255,196,0,0.2)', color: 'rgba(255,196,0,0.8)' }}
                  >
                    Device → Detect → Dispatch → Resolve → Improve
                  </span>
                </div>

                {/* Floating status badges */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-2 top-[22%] glass-card px-3 py-2 flex items-center gap-2"
                  style={{ border: '1px solid rgba(59,130,246,0.25)' }}
                >
                  <div className="w-2 h-2 rounded-full bg-blue-data animate-node-pulse" />
                  <div>
                    <div className="text-xs font-bold text-white">Level: 62%</div>
                    <div className="text-[10px] text-text-secondary">2s ago</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                  className="absolute right-2 top-1/3 glass-card px-3 py-2 flex items-center gap-2"
                  style={{ border: '1px solid rgba(255,196,0,0.2)' }}
                >
                  <div className="w-2 h-2 rounded-full animate-node-pulse" style={{ background: '#FFC400' }} />
                  <div>
                    <div className="text-xs font-bold" style={{ color: '#FFC400' }}>Motor: ON</div>
                    <div className="text-[10px] text-text-secondary">Auto-triggered</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute right-2 bottom-1/3 glass-card px-3 py-2 flex items-center gap-2"
                  style={{ border: '1px solid rgba(16,185,129,0.2)' }}
                >
                  <div className="w-2 h-2 rounded-full animate-signal-pulse" style={{ background: '#10B981' }} />
                  <div className="text-xs font-bold" style={{ color: '#10B981' }}>Vendor Dispatched</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scrolling badges ticker */}
      <div className="relative z-10 border-t border-white/[0.05] overflow-hidden py-4" style={{ background: 'rgba(17,24,39,0.5)' }}>
        <motion.div
          animate={{ x: [0, -50 * scrollingBadges.length] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-6 whitespace-nowrap"
          style={{ width: 'max-content' }}
        >
          {[...scrollingBadges, ...scrollingBadges].map((badge, i) => (
            <span key={i} className="text-xs font-medium text-text-secondary flex items-center gap-2 px-2">
              {badge}
              <span className="w-1 h-1 rounded-full bg-yellow-DEFAULT/30 flex-shrink-0" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-secondary tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-yellow-DEFAULT/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
