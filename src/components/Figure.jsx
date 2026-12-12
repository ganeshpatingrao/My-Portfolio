import { useEffect, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import person from '../assets/person.png'
import chair from '../assets/chair.png'
import bust from '../assets/person-bust.png'

// Ganesh sits on the chair at load. On scroll the chair falls away, and he keeps
// drifting down the page with you, swaying with your scroll speed.
const K = [0, 0.07, 0.17, 0.36, 0.58, 0.8, 1]
const SPR = { stiffness: 70, damping: 20, mass: 0.8 }
const IMG_SHADOW = { filter: 'drop-shadow(0 28px 30px rgba(15,23,60,.28))' }

export default function Figure() {
  const { scrollY, scrollYProgress: p } = useScroll()
  const [dim, setDim] = useState({ w: 1200, h: 800 })
  useEffect(() => {
    const f = () => setDim({ w: window.innerWidth, h: window.innerHeight })
    f(); window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  const { w, h } = dim, mob = w < 768
  const side = (mob ? 0.27 : 0.33) * w

  const x = useSpring(useTransform(p, K, [0, 0, side, -side, side, -side, 0]), SPR)
  const y = useSpring(useTransform(p, K, [0, 0, 0.2 * h, 0.24 * h, 0.28 * h, 0.24 * h, 0.34 * h]), SPR)
  const s = useSpring(useTransform(p, K, mob ? [1, 1, 0.5, 0.45, 0.45, 0.45, 0.6] : [1, 1, 0.72, 0.62, 0.62, 0.62, 0.8]), SPR)
  const rBase = useSpring(useTransform(p, K, [0, 0, 12, -10, 10, -8, 0]), SPR)
  const vel = useSpring(useVelocity(scrollY), { stiffness: 90, damping: 30 })
  const rVel = useTransform(vel, [-3000, 3000], [-14, 14])
  const rot = useTransform([rBase, rVel], ([a, b]) => a + b)
  const op = useTransform(p, [0, 0.07, 0.17], [1, 1, mob ? 0.5 : 1])

  // chair falls off the page, tumbling
  const cy = useTransform(scrollY, [h * 0.04, h * 0.8], [0, h * 1.15])
  const cx = useTransform(scrollY, [h * 0.04, h * 0.8], [0, w * 0.12])
  const cr = useTransform(scrollY, [h * 0.04, h * 0.8], [0, -48])
  const crx = useTransform(scrollY, [h * 0.04, h * 0.8], [0, 75])
  const cs = useTransform(scrollY, [h * 0.04, h * 0.8], [1, 0.8])
  const co = useTransform(scrollY, [h * 0.04, h * 0.25, h * 0.8], [1, 1, 0])

  // legs fade away so the awkward seated pose disappears; only the upper body floats on
  const legs = useTransform(scrollY, [h * 0.25, h * 0.8], [1, 0])

  // mouse 3D tilt
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-15, 15]), { stiffness: 120, damping: 18 })
  useEffect(() => {
    const m = (e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5) }
    window.addEventListener('pointermove', m)
    return () => window.removeEventListener('pointermove', m)
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
      <motion.div style={{ x, y, scale: s, rotate: rot, opacity: op, top: '12vh', left: '50%', width: 'min(56vh, 88vw)', translate: '-50% 0' }} className="absolute">
        <motion.div
          initial={{ opacity: 0, y: 160, rotateY: -65, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 55, damping: 14, delay: 0.55 }}
          style={{ transformPerspective: 1200 }}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
            <div className="float-y relative">
              <motion.img src={chair} alt="" draggable="false" className="absolute inset-0 w-full h-full select-none"
                style={{ ...IMG_SHADOW, x: cx, y: cy, rotate: cr, rotateX: crx, scale: cs, opacity: co }} />
              <img src={bust} alt="" draggable="false" className="absolute left-0 top-0 select-none" style={{ ...IMG_SHADOW, width: '71.1%' }} />
              <motion.img src={person} alt="Ganesh" draggable="false" className="relative w-full select-none" style={{ ...IMG_SHADOW, opacity: legs }} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
