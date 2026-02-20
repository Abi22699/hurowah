'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Database, Radio, Bot, BrainCircuit, Car, Wrench, Infinity, Zap, TrendingUp } from 'lucide-react'

function ClosedLoopCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const [layout, setLayout] = useState<any>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const getLayout = (W: number, H: number) => {
      const cx = W / 2
      const cy = H / 2
      const loopR = Math.min(W, H) * 0.35

      const loopNodes = [
        { label: 'Tank', icon: Database, color: '#3B82F6', desc: 'Water storage' },
        { label: 'Sensor', icon: Radio, color: '#06B6D4', desc: 'Real-time data' },
        { label: 'AI Engine', icon: Bot, color: '#FFC400', desc: 'Intelligence' },
        { label: 'Prediction', icon: BrainCircuit, color: '#8B5CF6', desc: 'Forecasting' },
        { label: 'Dispatch', icon: Car, color: '#F59E0B', desc: 'Vendor alert' },
        { label: 'Repair', icon: Wrench, color: '#10B981', desc: 'Resolution' },
      ]

      const nodesWithPos = loopNodes.map((node, i) => {
        const angle = (i / loopNodes.length) * Math.PI * 2 - Math.PI / 2
        return {
          ...node,
          x: cx + Math.cos(angle) * loopR,
          y: cy + Math.sin(angle) * loopR,
          angle
        }
      })

      return { loopNodes: nodesWithPos, cx, cy, loopR }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)

      const newLayout = getLayout(canvas.offsetWidth, canvas.offsetHeight)
      setLayout(newLayout)
      layoutRef.current = newLayout
    }

    // Use ref for animation loop
    const layoutRef = { current: getLayout(canvas.offsetWidth, canvas.offsetHeight) }

    resize()
    window.addEventListener('resize', resize)

    // Particles on the loop
    const particles: Array<{ t: number; speed: number; size: number; color: string }> = []
    const colors = ['#3B82F6', '#06B6D4', '#FFC400', '#8B5CF6', '#F59E0B', '#10B981']
    for (let i = 0; i < 20; i++) {
      particles.push({
        t: Math.random(),
        speed: 0.0015 + Math.random() * 0.001,
        size: 2 + Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const draw = (timestamp: number) => {
      const time = timestamp / 1000
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      const { loopNodes, cx, cy, loopR } = layoutRef.current

      ctx.clearRect(0, 0, W, H)

      // Background glow at center
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, loopR * 0.6)
      centerGlow.addColorStop(0, 'rgba(59,130,246,0.04)')
      centerGlow.addColorStop(0.5, 'rgba(255,196,0,0.02)')
      centerGlow.addColorStop(1, 'transparent')
      ctx.fillStyle = centerGlow
      ctx.fillRect(0, 0, W, H)

      // Draw loop path (dashed ring)
      ctx.beginPath()
      ctx.arc(cx, cy, loopR, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 2
      ctx.setLineDash([6, 10])
      ctx.stroke()
      ctx.setLineDash([])

      // Draw arrows along loop
      for (let i = 0; i < loopNodes.length; i++) {
        // Position arrows halfway between nodes
        const a2 = ((i + 0.5) / loopNodes.length) * Math.PI * 2 - Math.PI / 2
        const ax = cx + Math.cos(a2) * loopR
        const ay = cy + Math.sin(a2) * loopR

        // Arrow direction tangent
        const ta = a2 + Math.PI / 2
        const arrowSize = 6
        ctx.save()
        ctx.translate(ax, ay)
        ctx.rotate(ta)
        ctx.beginPath()
        ctx.moveTo(0, -arrowSize)
        ctx.lineTo(arrowSize * 0.5, 0)
        ctx.lineTo(-arrowSize * 0.5, 0)
        ctx.closePath()
        ctx.fillStyle = 'rgba(255,255,255,0.12)'
        ctx.fill()
        ctx.restore()
      }

      // Draw glow arc segments between nodes
      loopNodes.forEach((node: any, i: number) => {
        const a1 = (i / loopNodes.length) * Math.PI * 2 - Math.PI / 2
        const a2 = ((i + 0.85) / loopNodes.length) * Math.PI * 2 - Math.PI / 2
        const segPulse = (Math.sin(time * 0.8 + i * 0.5) + 1) / 2

        ctx.beginPath()
        ctx.arc(cx, cy, loopR, a1, a2)
        ctx.strokeStyle = `${node.color}${Math.round((0.15 + segPulse * 0.25) * 255).toString(16).padStart(2, '0')}`
        ctx.lineWidth = 3 + segPulse * 2
        ctx.stroke()
      })

      // Move particles
      particles.forEach(p => {
        p.t = (p.t + p.speed) % 1
        const angle = p.t * Math.PI * 2 - Math.PI / 2
        const px = cx + Math.cos(angle) * loopR
        const py = cy + Math.sin(angle) * loopR

        const nodeIdx = Math.floor(p.t * loopNodes.length) % loopNodes.length
        const pColor = loopNodes[nodeIdx].color
        const c = { r: parseInt(pColor.slice(1, 3), 16), g: parseInt(pColor.slice(3, 5), 16), b: parseInt(pColor.slice(5, 7), 16) }

        const pgrd = ctx.createRadialGradient(px, py, 0, px, py, p.size * 2.5)
        pgrd.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.9)`)
        pgrd.addColorStop(1, 'transparent')
        ctx.fillStyle = pgrd
        ctx.beginPath()
        ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fillStyle = pColor
        ctx.fill()
      })

      // Draw node circles only (icons are DOM)
      loopNodes.forEach((node: any, i: number) => {
        const nx = node.x
        const ny = node.y
        const pulse = (Math.sin(time * 1.2 + i * 0.8) + 1) / 2
        const c = { r: parseInt(node.color.slice(1, 3), 16), g: parseInt(node.color.slice(3, 5), 16), b: parseInt(node.color.slice(5, 7), 16) }

        // Node outer glow
        const grd = ctx.createRadialGradient(nx, ny, 0, nx, ny, 28 + pulse * 8)
        grd.addColorStop(0, `rgba(${c.r},${c.g},${c.b},0.3)`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(nx, ny, 28 + pulse * 8, 0, Math.PI * 2)
        ctx.fill()

        // Node circle
        ctx.beginPath()
        ctx.arc(nx, ny, 20, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.18)`
        ctx.fill()
        ctx.strokeStyle = node.color
        ctx.lineWidth = 2
        ctx.stroke()
      })

      // Center "CLOSED LOOP" text
      const centerPulse = (Math.sin(time * 0.5) + 1) / 2
      const textGrd = ctx.createLinearGradient(cx - 50, cy, cx + 50, cy)
      textGrd.addColorStop(0, '#FFC400')
      textGrd.addColorStop(1, '#3B82F6')
      ctx.fillStyle = textGrd
      ctx.font = '700 14px Inter, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('CLOSED', cx, cy - 8)
      ctx.fillText('LOOP', cx, cy + 10)
      ctx.fillStyle = `rgba(255,255,255,${0.2 + centerPulse * 0.2})`
      ctx.font = '400 8px Inter, sans-serif'
      ctx.fillText('Platform', cx, cy + 26)

      // Center badge glow
      const badgeGrd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 35)
      badgeGrd.addColorStop(0, `rgba(255,196,0,${0.08 + centerPulse * 0.06})`)
      badgeGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = badgeGrd
      ctx.beginPath()
      ctx.arc(cx, cy, 35, 0, Math.PI * 2)
      ctx.fill()

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {layout && layout.loopNodes.map((node: any, i: number) => (
        <div
          key={i}
          className="absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: node.x, top: node.y }}
        >
          {/* Icon overlay */}
          <div className="w-10 h-10 flex items-center justify-center -mt-8">
            <node.icon className="w-5 h-5" style={{ color: node.color }} />
          </div>
          {/* Labels moved to DOM for crispness */}
          <div className="absolute top-6 left-0 right-0 flex flex-col items-center whitespace-nowrap pt-2">
            <span className="text-[10px] font-bold text-white/90">{node.label}</span>
            <span className="text-[9px] text-white/50">{node.desc}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ClosedLoop() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const features = [
    { icon: Infinity, title: 'Continuous Intelligence', desc: 'Every data point feeds the AI loop, making predictions smarter over time.' },
    { icon: Zap, title: 'Zero Manual Steps', desc: 'From anomaly to resolution — fully automated with vendor dispatch.' },
    { icon: TrendingUp, title: 'Self-Improving Platform', desc: 'Each resolution teaches the AI, reducing future failures proactively.' },
  ]

  return (
    <section
      ref={sectionRef}
      id="closed-loop"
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
          className="text-center mb-12"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#8B5CF6' }} />
            Closed-Loop Infrastructure
          </span>
          <h2 className="heading-section text-white mb-4">
            The Only Platform That{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Closes the Loop.
            </span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            Water flows. Intelligence flows. Resolution flows. TankPulse is the only water infrastructure platform where the loop never breaks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl overflow-hidden"
            style={{
              border: '1px solid rgba(139,92,246,0.15)',
              background: 'rgba(11,18,32,0.8)',
            }}
          >
            <div style={{ height: '420px' }}>
              <ClosedLoopCanvas />
            </div>
          </motion.div>

          {/* Right: Features */}
          <div className="flex flex-col gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card p-6 flex gap-4 group"
              >
                <span className="text-3xl flex-shrink-0 mt-0.5"><feat.icon className="w-8 h-8 text-white" /></span>
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Big stat */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl text-center"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.08), rgba(59,130,246,0.06))',
                border: '1px solid rgba(139,92,246,0.15)',
              }}
            >
              <div className="text-4xl font-black text-white mb-1">
                <span
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  100%
                </span>
              </div>
              <p className="text-sm text-text-secondary">Loop closure rate across all monitored installations</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
