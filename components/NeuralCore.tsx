'use client'
import { useRef, useEffect, useCallback, useState } from 'react'

// ─── TYPES ─── //
interface Node {
    x: number; y: number
    baseX: number; baseY: number
    vx: number; vy: number
    radius: number
    brightness: number
    phase: number
}

interface Pulse {
    fromIdx: number; toIdx: number
    progress: number
    speed: number
    brightness: number
}

interface Props {
    width?: number
    height?: number
    className?: string
}

// ─── DEVICE SILHOUETTE PATH ─── //
// TankPulse = octagonal device (rectangle with clipped corners) + cable conduits
function getDevicePath(w: number, h: number): Path2D {
    const cx = w / 2, cy = h / 2
    const bw = 200, bh = 180 // body size
    const corner = 32 // corner clip size
    const p = new Path2D()
    // Octagonal body
    p.moveTo(cx - bw / 2 + corner, cy - bh / 2)
    p.lineTo(cx + bw / 2 - corner, cy - bh / 2)
    p.lineTo(cx + bw / 2, cy - bh / 2 + corner)
    p.lineTo(cx + bw / 2, cy + bh / 2 - corner)
    p.lineTo(cx + bw / 2 - corner, cy + bh / 2)
    p.lineTo(cx - bw / 2 + corner, cy + bh / 2)
    p.lineTo(cx - bw / 2, cy + bh / 2 - corner)
    p.lineTo(cx - bw / 2, cy - bh / 2 + corner)
    p.closePath()
    return p
}

// Generate nodes INSIDE the device shape
function isInShape(x: number, y: number, cx: number, cy: number) {
    const bw = 200, bh = 180, corner = 32
    const lx = cx - bw / 2, rx = cx + bw / 2, ty = cy - bh / 2, by = cy + bh / 2
    if (x < lx || x > rx || y < ty || y > by) return false
    // corner clips
    if (x < lx + corner && y < ty + corner && (x - lx - corner) + (y - ty - corner) < 0) return false
    if (x > rx - corner && y < ty + corner && (rx - corner - x) + (y - ty - corner) < 0) return false
    if (x > rx - corner && y > by - corner && (rx - corner - x) + (by - corner - y) < 0) return false
    if (x < lx + corner && y > by - corner && (x - lx - corner) + (by - corner - y) < 0) return false
    return true
}

function generateNodes(count: number, w: number, h: number): Node[] {
    const cx = w / 2, cy = h / 2
    const nodes: Node[] = []
    let attempts = 0
    while (nodes.length < count && attempts < count * 10) {
        const x = cx - 95 + Math.random() * 190
        const y = cy - 85 + Math.random() * 170
        attempts++
        if (isInShape(x, y, cx, cy)) {
            nodes.push({
                x, y, baseX: x, baseY: y,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                radius: 1.2 + Math.random() * 1.8,
                brightness: 0.3 + Math.random() * 0.4,
                phase: Math.random() * Math.PI * 2,
            })
        }
    }
    return nodes
}

// Build connections between nearby nodes
function buildConnections(nodes: Node[], maxDist: number): [number, number][] {
    const conns: [number, number][] = []
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x
            const dy = nodes[i].y - nodes[j].y
            if (dx * dx + dy * dy < maxDist * maxDist) {
                conns.push([i, j])
            }
        }
    }
    return conns
}

export default function NeuralCore({ width = 520, height = 440, className = '' }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: width / 2, y: height / 2, active: false })
    const nodesRef = useRef<Node[]>([])
    const connsRef = useRef<[number, number][]>([])
    const pulsesRef = useRef<Pulse[]>([])
    const frameRef = useRef(0)
    const sweepRef = useRef(0)
    const surgeRef = useRef(0)
    const rippleRef = useRef(0)
    const [ready, setReady] = useState(false)

    // Initialize
    useEffect(() => {
        nodesRef.current = generateNodes(130, width, height)
        connsRef.current = buildConnections(nodesRef.current, 42)
        setReady(true)
    }, [width, height])

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = canvasRef.current?.getBoundingClientRect()
        if (!rect) return
        mouseRef.current = {
            x: (e.clientX - rect.left) * (width / rect.width),
            y: (e.clientY - rect.top) * (height / rect.height),
            active: true,
        }
    }, [width, height])

    const handleMouseLeave = useCallback(() => {
        mouseRef.current.active = false
    }, [])

    // Main animation loop
    useEffect(() => {
        if (!ready) return
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animId: number
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = width * dpr
        canvas.height = height * dpr
        ctx.scale(dpr, dpr)

        const cx = width / 2, cy = height / 2
        const devicePath = getDevicePath(width, height)

        function animate(time: number) {
            frameRef.current++
            const t = time * 0.001

            ctx!.clearRect(0, 0, width, height)

            const nodes = nodesRef.current
            const conns = connsRef.current
            const pulses = pulsesRef.current
            const mouse = mouseRef.current

            // ─── UPDATE NODES ─── //
            for (const node of nodes) {
                // Drift
                node.x += node.vx
                node.y += node.vy

                // Spring back
                node.x += (node.baseX - node.x) * 0.02
                node.y += (node.baseY - node.y) * 0.02

                // Cursor attraction
                if (mouse.active) {
                    const dx = mouse.x - node.x
                    const dy = mouse.y - node.y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 120 && dist > 1) {
                        const force = (1 - dist / 120) * 0.6
                        node.x += dx / dist * force
                        node.y += dy / dist * force
                    }
                }

                // Keep inside shape
                if (!isInShape(node.x, node.y, cx, cy)) {
                    node.x = node.baseX
                    node.y = node.baseY
                }

                // Ripple wave distortion (water physics)
                const ripplePhase = t * 0.8 + node.baseX * 0.015
                node.y += Math.sin(ripplePhase) * 0.25

                // Bounce off edges gently
                node.vx += (Math.random() - 0.5) * 0.01
                node.vy += (Math.random() - 0.5) * 0.01
                node.vx *= 0.98
                node.vy *= 0.98
            }

            // ─── SWEEPS & SURGES ─── //
            sweepRef.current = (sweepRef.current + 0.003) % 1
            if (Math.random() < 0.003) surgeRef.current = 1
            surgeRef.current *= 0.97
            rippleRef.current = (t * 0.3) % 1

            // ─── SPAWN PULSES ─── //
            if (Math.random() < 0.06 && pulses.length < 40 && conns.length > 0) {
                const ci = Math.floor(Math.random() * conns.length)
                pulses.push({
                    fromIdx: conns[ci][0], toIdx: conns[ci][1],
                    progress: 0,
                    speed: 0.008 + Math.random() * 0.012,
                    brightness: 0.6 + Math.random() * 0.4,
                })
            }

            // Update pulses
            for (let i = pulses.length - 1; i >= 0; i--) {
                pulses[i].progress += pulses[i].speed
                if (pulses[i].progress > 1) pulses.splice(i, 1)
            }

            // ─── DRAW ─── //

            // Draw device outline glow
            ctx!.save()
            ctx!.shadowColor = 'rgba(255, 196, 0, 0.08)'
            ctx!.shadowBlur = 30
            ctx!.strokeStyle = 'rgba(255, 196, 0, 0.12)'
            ctx!.lineWidth = 1.5
            ctx!.stroke(devicePath)
            ctx!.restore()

            // Clip inside device for neural content
            ctx!.save()
            ctx!.clip(devicePath)

            // Ripple wave (water physics — refractive sweep)
            const rippleX = (rippleRef.current * (width + 100)) - 50
            const rippleGrad = ctx!.createLinearGradient(rippleX - 40, 0, rippleX + 40, 0)
            rippleGrad.addColorStop(0, 'rgba(59, 130, 246, 0)')
            rippleGrad.addColorStop(0.5, 'rgba(59, 130, 246, 0.03)')
            rippleGrad.addColorStop(1, 'rgba(59, 130, 246, 0)')
            ctx!.fillStyle = rippleGrad
            ctx!.fill(devicePath)

            // Draw connections
            for (const [i, j] of conns) {
                const a = nodes[i], b = nodes[j]
                const dx = a.x - b.x, dy = a.y - b.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                let alpha = Math.max(0, 0.08 - dist / 600)

                // Cursor brightness boost
                if (mouse.active) {
                    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
                    const md = Math.sqrt((mouse.x - mx) ** 2 + (mouse.y - my) ** 2)
                    if (md < 100) alpha += (1 - md / 100) * 0.12
                }

                // Surge boost
                alpha += surgeRef.current * 0.06

                ctx!.beginPath()
                ctx!.moveTo(a.x, a.y)
                ctx!.lineTo(b.x, b.y)
                ctx!.strokeStyle = `rgba(255, 196, 0, ${alpha})`
                ctx!.lineWidth = 0.5
                ctx!.stroke()
            }

            // Draw pulses
            for (const pulse of pulses) {
                const a = nodes[pulse.fromIdx], b = nodes[pulse.toIdx]
                const px = a.x + (b.x - a.x) * pulse.progress
                const py = a.y + (b.y - a.y) * pulse.progress
                const glow = ctx!.createRadialGradient(px, py, 0, px, py, 5)
                glow.addColorStop(0, `rgba(255, 215, 50, ${pulse.brightness * 0.7})`)
                glow.addColorStop(1, 'rgba(255, 215, 50, 0)')
                ctx!.fillStyle = glow
                ctx!.fillRect(px - 5, py - 5, 10, 10)
            }

            // Draw nodes
            for (const node of nodes) {
                let b = node.brightness + Math.sin(t * 1.5 + node.phase) * 0.15
                b += surgeRef.current * 0.3

                // Cursor proximity brightness
                if (mouse.active) {
                    const md = Math.sqrt((mouse.x - node.x) ** 2 + (mouse.y - node.y) ** 2)
                    if (md < 100) b += (1 - md / 100) * 0.4
                }

                b = Math.min(1, b)

                // Node glow
                const glow = ctx!.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 3)
                glow.addColorStop(0, `rgba(255, 196, 0, ${b * 0.5})`)
                glow.addColorStop(1, 'rgba(255, 196, 0, 0)')
                ctx!.fillStyle = glow
                ctx!.fillRect(node.x - node.radius * 3, node.y - node.radius * 3, node.radius * 6, node.radius * 6)

                // Node core
                ctx!.beginPath()
                ctx!.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
                ctx!.fillStyle = `rgba(255, 210, 40, ${b})`
                ctx!.fill()
            }

            // Light sweep across device (every ~6s)
            const sweepX = cx - 120 + sweepRef.current * 240
            const sweepGrad = ctx!.createLinearGradient(sweepX - 20, 0, sweepX + 20, 0)
            sweepGrad.addColorStop(0, 'rgba(255, 255, 255, 0)')
            sweepGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.015 + surgeRef.current * 0.03})`)
            sweepGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
            ctx!.fillStyle = sweepGrad
            ctx!.fill(devicePath)

            // Cursor micro-particle trail
            if (mouse.active) {
                for (let i = 0; i < 3; i++) {
                    const px = mouse.x + (Math.random() - 0.5) * 20
                    const py = mouse.y + (Math.random() - 0.5) * 20
                    if (isInShape(px, py, cx, cy)) {
                        ctx!.beginPath()
                        ctx!.arc(px, py, 0.8, 0, Math.PI * 2)
                        ctx!.fillStyle = 'rgba(255, 220, 80, 0.3)'
                        ctx!.fill()
                    }
                }
            }

            ctx!.restore()

            // ─── OUTER EFFECTS ─── //

            // Ripple waves emitting outward from device
            for (let r = 0; r < 3; r++) {
                const rippleProgress = ((t * 0.2 + r * 0.33) % 1)
                const rippleRadius = 100 + rippleProgress * 160
                const rippleAlpha = (1 - rippleProgress) * 0.04
                ctx!.beginPath()
                ctx!.ellipse(cx, cy, rippleRadius * 1.2, rippleRadius * 0.95, 0, 0, Math.PI * 2)
                ctx!.strokeStyle = `rgba(255, 196, 0, ${rippleAlpha})`
                ctx!.lineWidth = 0.6
                ctx!.stroke()
            }

            // Draw device outline (sharp)
            ctx!.strokeStyle = 'rgba(255, 196, 0, 0.2)'
            ctx!.lineWidth = 1
            ctx!.stroke(devicePath)

            // Corner bolts (8 corners of the octagon)
            const bw = 200, bh = 180, corner2 = 32
            const corners = [
                [cx - bw / 2 + corner2, cy - bh / 2 + 4],
                [cx + bw / 2 - corner2, cy - bh / 2 + 4],
                [cx + bw / 2 - 4, cy - bh / 2 + corner2],
                [cx + bw / 2 - 4, cy + bh / 2 - corner2],
                [cx + bw / 2 - corner2, cy + bh / 2 - 4],
                [cx - bw / 2 + corner2, cy + bh / 2 - 4],
                [cx - bw / 2 + 4, cy + bh / 2 - corner2],
                [cx - bw / 2 + 4, cy - bh / 2 + corner2],
            ]
            for (const [bx, by] of corners) {
                ctx!.beginPath()
                ctx!.arc(bx, by, 2.5, 0, Math.PI * 2)
                ctx!.fillStyle = 'rgba(255, 196, 0, 0.15)'
                ctx!.fill()
                ctx!.strokeStyle = 'rgba(255, 196, 0, 0.1)'
                ctx!.lineWidth = 0.5
                ctx!.stroke()
            }

            // Cable conduits (right side)
            for (let c = 0; c < 3; c++) {
                const cy2 = cy - 20 + c * 20
                const startX = cx + bw / 2
                ctx!.beginPath()
                ctx!.moveTo(startX, cy2)
                ctx!.bezierCurveTo(startX + 30, cy2, startX + 50, cy2 + c * 5 - 5, startX + 80, cy2 + c * 10 - 10)
                ctx!.strokeStyle = 'rgba(255, 196, 0, 0.1)'
                ctx!.lineWidth = 2.5
                ctx!.stroke()
                // Signal in cable
                const cableProgress = (t * 0.4 + c * 0.3) % 1
                const cpx = startX + cableProgress * 60
                const cpGlow = ctx!.createRadialGradient(cpx, cy2, 0, cpx, cy2, 4)
                cpGlow.addColorStop(0, 'rgba(255, 210, 50, 0.3)')
                cpGlow.addColorStop(1, 'rgba(255, 210, 50, 0)')
                ctx!.fillStyle = cpGlow
                ctx!.fillRect(cpx - 4, cy2 - 4, 8, 8)
            }

            // "TankPulse" label inside device (subtle)
            ctx!.font = '600 11px system-ui, sans-serif'
            ctx!.fillStyle = `rgba(255, 196, 0, ${0.1 + surgeRef.current * 0.1})`
            ctx!.textAlign = 'center'
            ctx!.fillText('TankPulse', cx, cy + 60)
            ctx!.font = '8px system-ui'
            ctx!.fillStyle = 'rgba(255, 196, 0, 0.06)'
            ctx!.fillText('Hyrowah Technologies', cx, cy + 72)

            animId = requestAnimationFrame(animate)
        }

        animId = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animId)
    }, [ready, width, height])

    return (
        <canvas
            ref={canvasRef}
            className={className}
            style={{ width, height }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        />
    )
}
