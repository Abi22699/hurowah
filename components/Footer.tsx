'use client'

import { motion } from 'framer-motion'

const footerLinks = {
  Product: ['How It Works', 'WaterWise Analytics', 'Motor Control', 'Pricing'],
  Company: ['About', 'Team', 'Careers', 'Blog'],
  Support: ['Documentation', 'Contact', 'WhatsApp', 'Partnerships'],
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: '#070D1B',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,196,0,0.2), transparent)' }}
      />

      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,196,0,0.1)', border: '1px solid rgba(255,196,0,0.2)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="3" fill="#FFC400" opacity="0.8"/>
                  <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2" stroke="#FFC400" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
                </svg>
              </div>
              <span className="text-base font-bold text-white">Tank<span className="text-yellow-DEFAULT">Pulse</span></span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed mb-5 max-w-xs">
              AI Water Intelligence Platform by Hyrowah Technologies. Bringing autonomous water management to every home and building in India.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', '▶'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-text-secondary hover:text-white hover:bg-white/10 transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold tracking-widest uppercase text-text-secondary mb-4">
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-secondary hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-text-secondary">
            © 2024 Hyrowah Technologies LLP. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-text-secondary hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs text-text-secondary hover:text-white transition-colors">Terms</a>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-node-pulse" />
              <span className="text-xs text-text-secondary">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
