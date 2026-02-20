'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Droplets, Coins, Search, Zap, BrainCircuit, AlertTriangle, TrendingUp } from 'lucide-react'

/* ── Animated Line Chart ── */
function AnimatedChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()

    const dataPoints = [45, 48, 52, 47, 55, 50, 58, 62, 65, 60, 70, 67, 72, 68, 75, 73, 78, 71, 80, 77, 82, 85, 80, 88, 84]
    const anomaly = [false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false, false, false, false, false, false]
    let progress = 0

    const draw = () => {
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      const padX = 20
      const padY = 20
      const chartW = W - padX * 2
      const chartH = H - padY * 2

      const minVal = 30
      const maxVal = 100
      const range = maxVal - minVal

      const pts = dataPoints.slice(0, Math.ceil(progress * dataPoints.length))

      if (pts.length < 2) {
        progress += 0.015
        animRef.current = requestAnimationFrame(draw)
        return
      }

      const getX = (i: number) => padX + (i / (dataPoints.length - 1)) * chartW
      const getY = (v: number) => padY + chartH - ((v - minVal) / range) * chartH

      // Grid lines
      for (let i = 0; i <= 4; i++) {
        const y = padY + (i / 4) * chartH
        ctx.beginPath()
        ctx.moveTo(padX, y)
        ctx.lineTo(padX + chartW, y)
        ctx.strokeStyle = 'rgba(255,255,255,0.04)'
        ctx.lineWidth = 1
        ctx.stroke()
        const val = Math.round(maxVal - (i / 4) * range)
        ctx.fillStyle = 'rgba(156,163,175,0.5)'
        ctx.font = '10px Inter, sans-serif'
        ctx.fillText(`${val}%`, 0, y + 4)
      }

      // Area fill
      ctx.beginPath()
      ctx.moveTo(getX(0), getY(pts[0]))
      for (let i = 1; i < pts.length; i++) {
        const x1 = getX(i - 1) + (getX(i) - getX(i - 1)) / 3
        const x2 = getX(i) - (getX(i) - getX(i - 1)) / 3
        ctx.bezierCurveTo(x1, getY(pts[i - 1]), x2, getY(pts[i]), getX(i), getY(pts[i]))
      }
      ctx.lineTo(getX(pts.length - 1), padY + chartH)
      ctx.lineTo(padX, padY + chartH)
      ctx.closePath()
      const areaGrad = ctx.createLinearGradient(0, padY, 0, padY + chartH)
      areaGrad.addColorStop(0, 'rgba(59,130,246,0.25)')
      areaGrad.addColorStop(0.5, 'rgba(6,182,212,0.1)')
      areaGrad.addColorStop(1, 'transparent')
      ctx.fillStyle = areaGrad
      ctx.fill()

      // Line
      ctx.beginPath()
      ctx.moveTo(getX(0), getY(pts[0]))
      for (let i = 1; i < pts.length; i++) {
        const x1 = getX(i - 1) + (getX(i) - getX(i - 1)) / 3
        const x2 = getX(i) - (getX(i) - getX(i - 1)) / 3
        ctx.bezierCurveTo(x1, getY(pts[i - 1]), x2, getY(pts[i]), getX(i), getY(pts[i]))
      }
      const lineGrad = ctx.createLinearGradient(padX, 0, padX + chartW, 0)
      lineGrad.addColorStop(0, '#3B82F6')
      lineGrad.addColorStop(0.5, '#06B6D4')
      lineGrad.addColorStop(1, '#FFC400')
      ctx.strokeStyle = lineGrad
      ctx.lineWidth = 2.5
      ctx.lineJoin = 'round'
      ctx.stroke()

      // Anomaly dot (red pulse)
      pts.forEach((v, i) => {
        if (anomaly[i] && i < pts.length) {
          const ax = getX(i)
          const ay = getY(v)
          const t = (Date.now() / 600) % 1
          // Pulse ring
          ctx.beginPath()
          ctx.arc(ax, ay, 8 + t * 12, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(239,68,68,${0.8 - t * 0.8})`
          ctx.lineWidth = 1.5
          ctx.stroke()
          // Core
          ctx.beginPath()
          ctx.arc(ax, ay, 4, 0, Math.PI * 2)
          ctx.fillStyle = '#EF4444'
          ctx.fill()
          ctx.fillStyle = 'rgba(239,68,68,0.3)'
          ctx.beginPath()
          ctx.arc(ax, ay, 8, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // Current point indicator
      if (pts.length > 1) {
        const lastX = getX(pts.length - 1)
        const lastY = getY(pts[pts.length - 1])
        const grd = ctx.createRadialGradient(lastX, lastY, 0, lastX, lastY, 12)
        grd.addColorStop(0, 'rgba(255,196,0,0.5)')
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(lastX, lastY, 12, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(lastX, lastY, 4, 0, Math.PI * 2)
        ctx.fillStyle = '#FFC400'
        ctx.fill()
      }

      if (progress < 1) {
        progress += 0.012
      }
      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  return (
    <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
  )
}

/* ── Animated Counter ── */
function Counter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * end))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, end])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

const insights = [
  { label: 'Water Saved', value: 40, suffix: '%', color: '#3B82F6', icon: Droplets },
  { label: 'Cost Reduction', value: 35, suffix: '%', color: '#FFC400', icon: Coins },
  { label: 'Leaks Detected', value: 98, suffix: '%', color: '#06B6D4', icon: Search },
  { label: 'Uptime', value: 99.9, suffix: '%', color: '#FFC400', icon: Zap },
]

export default function WaterWise() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section
      ref={sectionRef}
      id="waterwise"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0B1220 0%, #0d1a2e 50%, #0B1220 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="tag-label mb-6 inline-flex" style={{ color: '#06B6D4', borderColor: 'rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.08)' }}>
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: '#06B6D4' }} />
            WaterWise Analytics
          </span>
          <h2 className="heading-section text-white mb-4">
            Intelligence That{' '}
            <span className="text-gradient-blue">Sees the Future</span>
          </h2>
          <p className="body-lg max-w-xl mx-auto">
            WaterWise transforms raw sensor data into predictive intelligence. Know what will happen before it does.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{
                background: 'linear-gradient(135deg, rgba(17,24,39,0.95), rgba(11,18,32,0.98))',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(6,182,212,0.05)',
              }}
            >
              {/* Dashboard title bar */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-DEFAULT/60" />
                    <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(34,197,94,0.6)' }} />
                  </div>
                  <span className="text-xs text-text-secondary font-medium ml-2">WaterWise Dashboard</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-node-pulse inline-block" />
                  <span className="text-xs text-green-400 font-medium">Live</span>
                </div>
              </div>

              {/* Chart area */}
              <div className="px-5 pt-4 pb-2">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Tank Level — Last 30 Days</p>
                    <p className="text-2xl font-bold text-white">84<span className="text-sm font-normal text-text-secondary">%</span></p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                      <span className="w-6 h-0.5 rounded-full" style={{ background: '#3B82F6' }} />
                      <span className="text-text-secondary">Actual</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-6 h-0.5 rounded-full border-dashed" style={{ borderTop: '1.5px dashed #FFC400', height: 0 }} />
                      <span className="text-text-secondary">Predicted</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="text-text-secondary">Anomaly</span>
                    </span>
                  </div>
                </div>
                <div style={{ height: '180px' }}>
                  <AnimatedChart />
                </div>
              </div>

              {/* Insights metrics row */}
              <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
                {[
                  { label: 'Avg Level', value: '72%', trend: '↑ 8%', up: true },
                  { label: 'Next Empty', value: '4.2d', trend: 'Predicted', up: null },
                  { label: 'Anomalies', value: '1', trend: '↓ 3 vs last', up: false },
                ].map((m, i) => (
                  <div key={i} className="px-4 py-3 text-center">
                    <p className="text-xs text-text-secondary mb-1">{m.label}</p>
                    <p className="text-lg font-bold text-white">{m.value}</p>
                    <p className="text-[10px] font-medium" style={{ color: m.up === true ? '#22C55E' : m.up === false ? '#EF4444' : '#9CA3AF' }}>
                      {m.trend}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Metrics + features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {insights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card p-5 flex flex-col gap-2 group"
                >
                  <item.icon className="w-8 h-8 mb-2" style={{ color: item.color }} />
                  <p className="text-2xl font-bold text-white tracking-tight">
                    <Counter end={Math.floor(item.value)} suffix={item.suffix} />
                  </p>
                  <p className="text-xs text-text-secondary font-medium">{item.label}</p>
                  <div className="h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500" style={{ background: item.color }} />
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {[
                { icon: BrainCircuit, title: 'Predictive Depletion Forecasts', desc: '94% accurate tank empty time prediction' },
                { icon: AlertTriangle, title: 'Leak & Anomaly Detection', desc: 'ML-powered spike analysis catches issues instantly' },
                { icon: TrendingUp, title: 'Historical Trend Analysis', desc: 'Weekly and monthly consumption reports' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-4 p-4 rounded-xl group hover:bg-white/[0.03] transition-colors"
                >
                  <item.icon className="w-6 h-6 flex-shrink-0 mt-0.5 text-blue-400" />
                  <div>
                    <p className="text-sm font-semibold text-white mb-0.5">{item.title}</p>
                    <p className="text-xs text-text-secondary">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="btn-primary self-start">
              Explore WaterWise Analytics
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
