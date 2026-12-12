import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const paths = {
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
}
export const Icon = ({ n, className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{paths[n]}</svg>
)

// Hover tilt + cursor-tracked spotlight glow (disabled for touch).
export function TiltCard({ children, className = '', max = 10, ...p }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 }), sy = useSpring(y, { stiffness: 200, damping: 20 })
  const rx = useTransform(sy, [-0.5, 0.5], [max, -max]), ry = useTransform(sx, [-0.5, 0.5], [-max, max])
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    x.set(px - 0.5); y.set(py - 0.5)
    e.currentTarget.style.backgroundImage = `radial-gradient(260px circle at ${px * 100}% ${py * 100}%, rgba(34,211,238,0.16), transparent 70%)`
  }
  const leave = (e) => { x.set(0); y.set(0); e.currentTarget.style.backgroundImage = '' }
  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={leave}
      whileHover={{ scale: 1.025, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`tilt-card will-change-transform ${className}`}
      {...p}
    >
      {children}
    </motion.div>
  )
}

// Wraps a button/link and pulls it gently toward the cursor within its bounds.
export function Magnetic({ children, strength = 16, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18 }), sy = useSpring(y, { stiffness: 260, damping: 18 })
  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - 0.5) * strength)
    y.set(((e.clientY - r.top) / r.height - 0.5) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.span ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ x: sx, y: sy, display: 'inline-block' }} className={className}>
      {children}
    </motion.span>
  )
}

// Heading unfolds like a box lid opening, once, when it scrolls into view.
export const Section = ({ id, title, children }) => (
  <section id={id} className="relative z-10 max-w-6xl mx-auto px-6 py-24 scroll-mt-12">
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(0% 48% 0% 48% round 18px)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 18px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-12">{title}</h2>
    </motion.div>
    {children}
  </section>
)
