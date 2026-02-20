'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Home, ArrowDownToLine, Factory, Building2, Sprout, Wheat, Landmark } from 'lucide-react'

const tankTypes = [
  {
    id: 'overhead',
    label: 'Overhead Tank',
    desc: 'Residential rooftop tanks',
    icon: Home,
    color: '#3B82F6',
    shape: 'rect',
    material: 'Plastic · HDPE',
    capacity: '500L – 5000L',
  },
  {
    id: 'underground',
    label: 'Underground Sump',
    desc: 'Subterranean water storage',
    icon: ArrowDownToLine,
    color: '#06B6D4',
    shape: 'sump',
    material: 'Concrete · RCC',
    capacity: '2000L – 50,000L',
  },
  {
    id: 'industrial',
    label: 'Industrial Tank',
    desc: 'Large-scale industrial storage',
    icon: Factory,
    color: '#FFC400',
    shape: 'cylinder',
    material: 'Steel · Stainless',
    capacity: '10,000L – 1M+',
  },
  {
    id: 'apartment',
    label: 'Apartment Complex',
    desc: 'Multi-unit residential systems',
    icon: Building2,
    color: '#8B5CF6',
    shape: 'tower',
    material: 'Concrete · RCC',
    capacity: '5000L – 100,000L',
  },
  {
    id: 'rural',
    label: 'Rural Storage',
    desc: 'Agricultural & rural storage',
    icon: Sprout,
    color: '#10B981',
    shape: 'dome',
    material: 'Plastic · Concrete',
    capacity: '1000L – 20,000L',
  },
]

function TankCanvas({ type, active }: { type: typeof tankTypes[0]; active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    canvas.width = 200 * dpr
    canvas.height = 220 * dpr
    ctx.scale(dpr, dpr)

    const draw = (timestamp: number) => {
      timeRef.current = timestamp / 1000
      const t = timeRef.current
      const W = 200
      const H = 220
      const cx = W / 2
      ctx.clearRect(0, 0, W, H)

      const pulse = active ? (Math.sin(t * 1.5) + 1) / 2 : 0
      const color = type.color

      const parseHex = (hex: string) => ({
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16),
      })
      const c = parseHex(color)

      // Outer glow
      if (active) {
        const outerGlow = ctx.createRadialGradient(cx, 110, 0, cx, 110, 90)
        outerGlow.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.12)`)
        outerGlow.addColorStop(1, 'transparent')
        ctx.fillStyle = outerGlow
        ctx.fillRect(0, 0, W, H)
      }

      // Draw TankPulse device (small, on top of tank)
      const deviceX = cx
      const deviceY = 28
      const deviceR = 16

      // Device glow
      const devGlow = ctx.createRadialGradient(deviceX, deviceY, 0, deviceX, deviceY, 30 + pulse * 8)
      devGlow.addColorStop(0, `rgba(255,196,0,${0.4 + pulse * 0.3})`)
      devGlow.addColorStop(1, 'transparent')
      ctx.fillStyle = devGlow
      ctx.beginPath()
      ctx.arc(deviceX, deviceY, 30 + pulse * 8, 0, Math.PI * 2)
      ctx.fill()

      // Device octagon
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 8
        const x = deviceX + Math.cos(a) * deviceR
        const y = deviceY + Math.sin(a) * deviceR
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fillStyle = 'rgba(25,35,55,0.98)'
      ctx.fill()
      ctx.strokeStyle = `rgba(255,196,0,${0.5 + pulse * 0.5})`
      ctx.lineWidth = 1.5
      ctx.stroke()

      // Device center
      ctx.beginPath()
      ctx.arc(deviceX, deviceY, 5, 0, Math.PI * 2)
      ctx.fillStyle = '#FFC400'
      ctx.fill()

      // Signal line from device to tank
      const lineGrad = ctx.createLinearGradient(deviceX, deviceY + deviceR, deviceX, 60)
      lineGrad.addColorStop(0, `rgba(255,196,0,${0.6 + pulse * 0.4})`)
      lineGrad.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0.3)`)
      ctx.beginPath()
      ctx.moveTo(deviceX, deviceY + deviceR)
      ctx.lineTo(deviceX, 60)
      ctx.strokeStyle = lineGrad
      ctx.lineWidth = 1.5
      ctx.stroke()

      // TANK SHAPE
      const tankTop = 60
      const tankBottom = 195
      const tankH = tankBottom - tankTop

      ctx.save()
      if (type.shape === 'rect') {
        // Standard rectangular tank
        const tw = 110
        ctx.beginPath()
        ctx.roundRect(cx - tw / 2, tankTop, tw, tankH, 8)
        ctx.fillStyle = 'rgba(17,24,39,0.95)'
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.4 + pulse * 0.3})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      } else if (type.shape === 'sump') {
        // Underground: wide flat
        const tw = 130
        const th = 80
        ctx.beginPath()
        ctx.roundRect(cx - tw / 2, tankTop + 40, tw, th, 6)
        ctx.fillStyle = 'rgba(17,24,39,0.95)'
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.4 + pulse * 0.3})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        // Ground lines
        ctx.setLineDash([3, 4])
        ctx.strokeStyle = 'rgba(255,255,255,0.05)'
        ctx.lineWidth = 1
        for (let i = 0; i < 3; i++) {
          ctx.beginPath()
          ctx.moveTo(0, tankTop + 30 + i * 12)
          ctx.lineTo(W, tankTop + 30 + i * 12)
          ctx.stroke()
        }
        ctx.setLineDash([])
      } else if (type.shape === 'cylinder') {
        // Cylinder
        const tw = 90
        ctx.save()
        ctx.beginPath()
        ctx.ellipse(cx, tankTop + 6, tw / 2, 12, 0, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.12)`
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.4 + pulse * 0.3})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.beginPath()
        ctx.rect(cx - tw / 2, tankTop + 6, tw, tankH - 20)
        ctx.fillStyle = 'rgba(17,24,39,0.95)'
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.3})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.beginPath()
        ctx.ellipse(cx, tankBottom - 14, tw / 2, 10, 0, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.08)`
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},0.25)`
        ctx.stroke()
        ctx.restore()
      } else if (type.shape === 'tower') {
        // Tower / multi-level
        const tw = 75
        const segments = 3
        for (let s = 0; s < segments; s++) {
          const segH = (tankH - 20) / segments
          const segW = tw - s * 8
          ctx.beginPath()
          ctx.roundRect(cx - segW / 2, tankTop + s * segH, segW, segH - 4, 4)
          ctx.fillStyle = `rgba(17,24,39,${0.9 + s * 0.02})`
          ctx.fill()
          ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.3 + pulse * 0.2})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      } else if (type.shape === 'dome') {
        // Dome tank
        const tw = 100
        ctx.beginPath()
        ctx.arc(cx, tankTop + 40, tw / 2, Math.PI, 0)
        ctx.lineTo(cx + tw / 2, tankBottom - 20)
        ctx.arc(cx, tankBottom - 20, tw / 2, 0, Math.PI)
        ctx.closePath()
        ctx.fillStyle = 'rgba(17,24,39,0.95)'
        ctx.fill()
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${0.4 + pulse * 0.3})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // Water level inside
      const wl = 0.55 + Math.sin(t * 0.5) * 0.03
      const waterTop = tankTop + tankH * (1 - wl)
      ctx.save()
      if (type.shape === 'rect') {
        ctx.beginPath()
        ctx.roundRect(cx - 54, tankTop, 108, tankH, 8)
        ctx.clip()
      } else {
        ctx.beginPath()
        ctx.rect(cx - 70, tankTop, 140, tankH)
        ctx.clip()
      }
      const waterGrd = ctx.createLinearGradient(0, waterTop, 0, tankBottom)
      waterGrd.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.3)`)
      waterGrd.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0.1)`)
      ctx.fillStyle = waterGrd
      ctx.fillRect(cx - 70, waterTop + 4, 140, tankH)

      // Wave
      ctx.beginPath()
      ctx.moveTo(cx - 70, waterTop)
      for (let x = 0; x <= 140; x += 2) {
        const wx = cx - 70 + x
        const wy = waterTop + Math.sin((x / 140) * Math.PI * 4 + t * 2) * 3
        ctx.lineTo(wx, wy)
      }
      ctx.lineTo(cx + 70, tankBottom)
      ctx.lineTo(cx - 70, tankBottom)
      ctx.closePath()
      ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.35)`
      ctx.fill()
      ctx.restore()

      // Level indicator text
      if (active) {
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.9)`
        ctx.font = '700 10px Inter, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(`${Math.round(wl * 100)}%`, cx, waterTop - 6)
      }

      animRef.current = requestAnimationFrame(draw)
    }
    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [type, active])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 200, height: 220, display: 'block' }}
    />
  )
}

export default function AnyTank() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % tankTypes.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const active = tankTypes[activeIndex]

  return (
    <section
      ref={sectionRef}
      id="any-tank"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0B1220 0%, #111827 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-data inline-block" />
            Universal Compatibility
          </span>
          <h2 className="heading-section text-white mb-4">
            One Device.{' '}
            <span className="text-gradient-blue">Any Tank.</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Designed to work with every tank type. Plastic. Concrete. Steel. Residential. Industrial.
            TankPulse adapts to your infrastructure.
          </p>
        </motion.div>

        {/* Main display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Left: Tank visualizer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6"
          >
            {/* Tank canvas */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div
                    className="rounded-2xl p-4 relative overflow-hidden"
                    style={{
                      background: 'rgba(17,24,39,0.8)',
                      border: `1px solid ${active.color}30`,
                      boxShadow: `0 0 40px ${active.color}15`,
                    }}
                  >
                    <TankCanvas type={active} active={true} />

                    {/* Material badge */}
                    <div
                      className="absolute bottom-6 right-4 text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: `${active.color}15`,
                        color: active.color,
                        border: `1px solid ${active.color}30`,
                      }}
                    >
                      {active.material}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Active glow */}
              <div
                className="absolute -inset-4 rounded-3xl pointer-events-none transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${active.color}08 0%, transparent 70%)`,
                  filter: 'blur(20px)',
                }}
              />
            </div>

            {/* Tank info */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <h3 className="text-lg font-bold text-white mb-1">
                  <active.icon className="inline-block w-6 h-6 mr-2 mb-1" /> {active.label}
                </h3>
                <p className="text-sm text-text-secondary mb-2">{active.desc}</p>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: `${active.color}10`,
                    color: active.color,
                    border: `1px solid ${active.color}25`,
                  }}
                >
                  Capacity: {active.capacity}
                </span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right: Tank type selector + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            {tankTypes.map((tank, i) => (
              <motion.button
                key={tank.id}
                onClick={() => setActiveIndex(i)}
                className="text-left p-4 rounded-xl transition-all duration-300 relative overflow-hidden"
                style={{
                  background: activeIndex === i ? `${tank.color}10` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${activeIndex === i ? tank.color + '40' : 'rgba(255,255,255,0.06)'}`,
                  boxShadow: activeIndex === i ? `0 0 20px ${tank.color}15` : 'none',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeIndex === i && (
                  <motion.div
                    layoutId="tank-active"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: `${tank.color}05` }}
                  />
                )}
                <div className="flex items-center gap-3 relative">
                  <tank.icon className="w-6 h-6" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-bold text-white">{tank.label}</span>
                      {activeIndex === i && (
                        <span
                          className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{ background: `${tank.color}20`, color: tank.color }}
                        >
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-text-secondary">{tank.desc}</span>
                  </div>
                  <motion.div
                    animate={{ opacity: activeIndex === i ? 1 : 0 }}
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: tank.color }}
                  />
                </div>

                {activeIndex === i && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3, ease: 'linear' }}
                    className="absolute bottom-0 left-0 h-0.5 rounded-full origin-left"
                    style={{ background: tank.color, width: '100%' }}
                  />
                )}
              </motion.button>
            ))}

            {/* Bottom tagline */}
            <div className="mt-2 p-4 rounded-xl" style={{ background: 'rgba(255,196,0,0.04)', border: '1px solid rgba(255,196,0,0.1)' }}>
              <p className="text-sm text-text-secondary">
                <span className="font-semibold text-yellow-DEFAULT">Universal Signal Protocol</span> — TankPulse's adaptive sensor stack automatically calibrates to any tank geometry, material, and scale.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom stat chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4 mt-16"
        >
          {[
            { icon: Home, label: 'Residential' },
            { icon: Building2, label: 'Commercial' },
            { icon: Factory, label: 'Industrial' },
            { icon: Wheat, label: 'Agricultural' },
            { icon: Landmark, label: 'Municipal' },
          ].map((chip, i) => (
            <span
              key={i}
              className="flex items-center gap-2 text-sm font-medium text-text-secondary px-4 py-2 rounded-full"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <chip.icon className="w-4 h-4" /> {chip.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
