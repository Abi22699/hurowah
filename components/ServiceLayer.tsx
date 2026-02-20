'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertTriangle, Car, CheckCircle2, Search, Ruler, Settings, Bot, Globe, Home, Building2, Hotel, Landmark, Factory, Wrench } from 'lucide-react'

function ServiceNetworkCanvas({ alertActive }: { alertActive: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const alertRef = useRef(false)
  const [layout, setLayout] = useState<any>(null)

  useEffect(() => { alertRef.current = alertActive }, [alertActive])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const getLayout = (W: number, H: number) => {
      const cx = W / 2
      const cy = H / 2
      return {
        core: { x: cx, y: cy, label: 'TankPulse\nAI Core', color: '#FFC400', r: 32, type: 'core' },
        nodes: [
          { x: cx - 180, y: cy - 100, label: 'Homes', icon: Home, color: '#3B82F6', r: 22, vendorNear: true },
          { x: cx + 180, y: cy - 80, label: 'Buildings', icon: Building2, color: '#3B82F6', r: 22, vendorNear: false },
          { x: cx - 150, y: cy + 120, label: 'Hotels', icon: Hotel, color: '#06B6D4', r: 22, vendorNear: false },
          { x: cx + 160, y: cy + 110, label: 'Municipal', icon: Landmark, color: '#06B6D4', r: 22, vendorNear: true },
          { x: cx, y: cy - 160, label: 'Industry', icon: Factory, color: '#8B5CF6', r: 22, vendorNear: false },
        ],
        vendors: [
          { x: cx - 260, y: cy - 20, label: 'Vendor A', icon: Car, color: '#FFC400', r: 18, status: 'dispatched' },
          { x: cx + 250, y: cy + 30, label: 'Vendor B', icon: Wrench, color: '#10B981', r: 18, status: 'available' },
          { x: cx - 80, y: cy + 180, label: 'Vendor C', icon: Car, color: '#FFC400', r: 18, status: 'enroute' },
        ],
      }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
      const currentLayout = getLayout(canvas.offsetWidth, canvas.offsetHeight)
      setLayout(currentLayout)
      // Store layout on canvas object or closure for draw loop?
      // Better to use a mutable ref for the layout used in draw loop to avoid effect re-run?
      // Actually, we can just re-calculate layout in draw loop or store it in a ref.
      // But we need state to render DOM nodes.
      // Let's use a ref for the draw loop layout.
      layoutRef.current = currentLayout
    }

    // We need a ref to access layout inside draw loop without dependency issues
    const layoutRef = { current: getLayout(canvas.offsetWidth, canvas.offsetHeight) }

    resize()
    window.addEventListener('resize', resize)

    let pulseParticles: Array<{ x: number; y: number; tx: number; ty: number; progress: number; speed: number; color: string; alert: boolean }> = []
    let alertPulse = 0
    let lastAlertState = false

    const draw = (timestamp: number) => {
      const t = timestamp / 1000
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      // Use the layout ref for drawing
      // If layoutRef is not updated by resize (because resize sets state), we might be lagging.
      // But resize() updates layoutRef.current.
      const { core, nodes, vendors } = layoutRef.current

      ctx.clearRect(0, 0, W, H)

      // Background field
      const bgGrd = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.min(W, H) * 0.6)
      bgGrd.addColorStop(0, 'rgba(255,196,0,0.03)')
      bgGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = bgGrd
      ctx.fillRect(0, 0, W, H)

      const isAlert = alertRef.current
      if (isAlert && !lastAlertState) {
        alertPulse = t
        pulseParticles.push({
          x: nodes[0].x, y: nodes[0].y,
          tx: vendors[0].x, ty: vendors[0].y,
          progress: 0, speed: 0.8, color: '#FF4444', alert: true,
        })
      }
      lastAlertState = isAlert

      // Draw connections: core → nodes
      nodes.forEach((node) => {
        const phase = (t * 0.5) % 1
        const gr = ctx.createLinearGradient(core.x, core.y, node.x, node.y)
        gr.addColorStop(0, `${node.color}60`)
        gr.addColorStop(1, `${node.color}15`)
        ctx.beginPath()
        ctx.moveTo(core.x, core.y)
        ctx.lineTo(node.x, node.y)
        ctx.strokeStyle = gr
        ctx.lineWidth = 1
        ctx.stroke()

        const dotX = core.x + (node.x - core.x) * phase
        const dotY = core.y + (node.y - core.y) * phase
        const dotGrd = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, 4)
        dotGrd.addColorStop(0, node.color)
        dotGrd.addColorStop(1, 'transparent')
        ctx.fillStyle = dotGrd
        ctx.beginPath()
        ctx.arc(dotX, dotY, 4, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw connections: nodes → vendors
      vendors.forEach((vendor, vi) => {
        nodes.forEach((node, ni) => {
          if ((vi === 0 && ni === 0) || (vi === 1 && ni === 1) || (vi === 2 && ni === 2)) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(vendor.x, vendor.y)
            ctx.setLineDash([3, 6])
            ctx.strokeStyle = `${vendor.color}30`
            ctx.lineWidth = 1
            ctx.stroke()
            ctx.setLineDash([])
          }
        })
      })

      if (isAlert) {
        const elapsed = t - alertPulse
        for (let r = 0; r < 3; r++) {
          const ringPhase = (elapsed * 1.2 + r * 0.4) % 1.2
          const ringR = ringPhase * 60
          const alpha = Math.max(0, 1 - ringPhase / 1.2)
          ctx.beginPath()
          ctx.arc(nodes[0].x, nodes[0].y, ringR, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(255,68,68,${alpha * 0.6})`
          ctx.lineWidth = 1.5
          ctx.stroke()
        }
      }

      pulseParticles = pulseParticles.filter(p => p.progress < 1)
      pulseParticles.forEach(p => {
        p.progress = Math.min(1, p.progress + p.speed * 0.016)
        const px = p.x + (p.tx - p.x) * p.progress
        const py = p.y + (p.ty - p.y) * p.progress
        const pgrd = ctx.createRadialGradient(px, py, 0, px, py, 8)
        pgrd.addColorStop(0, p.color)
        pgrd.addColorStop(1, 'transparent')
        ctx.fillStyle = pgrd
        ctx.beginPath()
        ctx.arc(px, py, 8, 0, Math.PI * 2)
        ctx.fill()
      })

      if (Math.random() < 0.03) {
        const nodeIdx = Math.floor(Math.random() * nodes.length)
        pulseParticles.push({
          x: core.x, y: core.y,
          tx: nodes[nodeIdx].x, ty: nodes[nodeIdx].y,
          progress: 0, speed: 0.4 + Math.random() * 0.3,
          color: nodes[nodeIdx].color, alert: false,
        })
      }

      // Draw core glow only
      const corePulse = (Math.sin(t * 0.8) + 1) / 2
      const coreGrd = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, 50 + corePulse * 15)
      coreGrd.addColorStop(0, 'rgba(255,196,0,0.25)')
      coreGrd.addColorStop(1, 'transparent')
      ctx.fillStyle = coreGrd
      ctx.beginPath()
      ctx.arc(core.x, core.y, 50 + corePulse * 15, 0, Math.PI * 2)
      ctx.fill()

      // Octagon core
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 8
        const x = core.x + Math.cos(a) * core.r
        const y = core.y + Math.sin(a) * core.r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fillStyle = 'rgba(25,35,55,0.98)'
      ctx.fill()
      ctx.strokeStyle = `rgba(255,196,0,${0.5 + corePulse * 0.5})`
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = '#FFC400'
      ctx.font = 'bold 9px Inter, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('AI', core.x, core.y - 3)
      ctx.fillText('CORE', core.x, core.y + 8)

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
      {layout && (
        <>
          {layout.nodes.map((node: any, i: number) => (
            <div
              key={i}
              className="absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: node.x, top: node.y }}
            >
              <div
                className="flex items-center justify-center rounded-full bg-navy-900 border"
                style={{
                  width: node.r * 2,
                  height: node.r * 2,
                  borderColor: node.color,
                  backgroundColor: 'rgba(11,18,32,0.9)'
                }}
              >
                <node.icon className="w-5 h-5" style={{ color: node.color }} />
              </div>
              <div className="mt-2 text-center">
                <div className="text-[10px] font-bold text-white text-shadow-sm">{node.label}</div>
              </div>
            </div>
          ))}
          {layout.vendors.map((vendor: any, i: number) => (
            <div
              key={i}
              className="absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: vendor.x, top: vendor.y }}
            >
              <div
                className="flex items-center justify-center rounded-full bg-navy-900 border"
                style={{
                  width: vendor.r * 2,
                  height: vendor.r * 2,
                  borderColor: vendor.status === 'dispatched' && alertActive ? '#FF4444' : vendor.color,
                  backgroundColor: 'rgba(11,18,32,0.9)'
                }}
              >
                <vendor.icon className="w-4 h-4" style={{ color: vendor.status === 'dispatched' && alertActive ? '#FF4444' : vendor.color }} />
              </div>
              <div className="mt-2 text-center">
                <div className="text-[9px] font-bold text-white/50">{vendor.status === 'dispatched' && alertActive ? 'Dispatched!' : vendor.status}</div>
                <div className="text-[9px] font-bold text-white">{vendor.label}</div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default function ServiceLayer() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const [alertActive, setAlertActive] = useState(false)
  const [dispatchStatus, setDispatchStatus] = useState<'idle' | 'detecting' | 'dispatched' | 'resolved'>('idle')

  const triggerAlert = () => {
    if (dispatchStatus !== 'idle') return
    setDispatchStatus('detecting')
    setAlertActive(true)
    setTimeout(() => setDispatchStatus('dispatched'), 1500)
    setTimeout(() => {
      setDispatchStatus('resolved')
      setAlertActive(false)
    }, 4000)
    setTimeout(() => setDispatchStatus('idle'), 6000)
  }

  const statusMessages = {
    idle: { text: 'System Normal · All nodes healthy', color: '#10B981', icon: CheckCircle },
    detecting: { text: 'Anomaly Detected · Classifying threat...', color: '#FF4444', icon: AlertTriangle },
    dispatched: { text: 'Service Dispatched · Vendor en route', color: '#FFC400', icon: Car },
    resolved: { text: 'Issue Resolved · Closed-loop complete', color: '#10B981', icon: CheckCircle2 },
  }

  return (
    <section
      ref={sectionRef}
      id="service-layer"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #111827 0%, #0B1220 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <span className="tag-label mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
            The Service Layer
          </span>
          <h2 className="heading-section text-white mb-4">
            We Don&apos;t Just Monitor.{' '}
            <span style={{ color: '#10B981', WebkitBackgroundClip: 'unset', WebkitTextFillColor: '#10B981' }}>We Maintain &amp; Innovate.</span>
          </h2>
          <p className="body-lg max-w-2xl mx-auto mb-8">
            This is our moat. Beyond detection — we inspect, audit, design, and build custom infrastructure solutions, backed by a closed vendor resolution network.
          </p>
          {/* 5-point service story */}
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            {[
              { icon: Search, label: 'On-site Inspection & Water Audit' },
              { icon: Ruler, label: 'Custom Infrastructure Planning' },
              { icon: Settings, label: 'System Redesign & Innovation' },
              { icon: Bot, label: 'Predictive Maintenance Integration' },
              { icon: Globe, label: 'Closed Vendor Resolution Network' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', color: 'rgba(255,255,255,0.85)' }}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Network visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(11,18,32,0.8)',
          }}
        >
          {/* Status bar */}
          <div
            className="flex items-center justify-between px-6 py-3 border-b"
            style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(17,24,39,0.8)' }}
          >
            <div className="flex items-center gap-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={dispatchStatus}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex items-center gap-2 text-sm font-semibold"
                  style={{ color: statusMessages[dispatchStatus].color }}
                >
                  {(() => {
                    const Icon = statusMessages[dispatchStatus].icon
                    return <Icon className="w-4 h-4" />
                  })()}
                  <span>{statusMessages[dispatchStatus].text}</span>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              onClick={triggerAlert}
              disabled={dispatchStatus !== 'idle'}
              className="text-xs font-semibold px-4 py-1.5 rounded-full transition-all"
              style={{
                background: dispatchStatus === 'idle' ? 'rgba(255,68,68,0.15)' : 'rgba(255,255,255,0.05)',
                color: dispatchStatus === 'idle' ? '#FF4444' : '#9CA3AF',
                border: `1px solid ${dispatchStatus === 'idle' ? 'rgba(255,68,68,0.3)' : 'rgba(255,255,255,0.08)'}`,
                cursor: dispatchStatus !== 'idle' ? 'not-allowed' : 'pointer',
              }}
            >
              {dispatchStatus === 'idle' ? '⚠️ Simulate Alert' : '⏳ Processing...'}
            </button>
          </div>

          {/* Canvas */}
          <div style={{ height: '420px' }}>
            <ServiceNetworkCanvas alertActive={alertActive} />
          </div>
        </motion.div>

        {/* Bottom cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10"
        >
          {[
            {
              icon: Search,
              title: 'Inspect & Audit',
              desc: 'On-site water audits, tank inspection, and infrastructure survey — we see what sensors alone cannot',
              color: '#FFC400',
            },
            {
              icon: Ruler,
              title: 'Design & Build',
              desc: 'Custom infrastructure planning, system redesign, and innovation — not just monitoring but engineering real solutions',
              color: '#3B82F6',
            },
            {
              icon: CheckCircle2,
              title: 'Maintain & Resolve',
              desc: 'Closed vendor network dispatches certified teams automatically — issue detected, vendor triggered, loop closed',
              color: '#10B981',
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 flex flex-col gap-3"
              style={{ borderColor: `${card.color}20` }}
            >
              <card.icon className="w-8 h-8 mb-2" style={{ color: card.color }} />
              <h3 className="text-base font-bold text-white">{card.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{card.desc}</p>
              <div className="h-0.5 w-12 rounded-full" style={{ background: card.color }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
