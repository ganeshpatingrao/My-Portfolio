import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Comet-style trail: each dot chases the one before it with softer springs.
const TRAIL = [
  { stiffness: 1000, damping: 50 },
  { stiffness: 620, damping: 46 },
  { stiffness: 400, damping: 42 },
  { stiffness: 260, damping: 38 },
  { stiffness: 170, damping: 34 },
]

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)

  // Fixed count of hooks (TRAIL is a constant array), so this is safe across renders.
  const trail = TRAIL.map((cfg) => ({
    x: useSpring(mx, cfg),
    y: useSpring(my, cfg),
  }))
  const ringX = useSpring(mx, { stiffness: 220, damping: 24 })
  const ringY = useSpring(my, { stiffness: 220, damping: 24 })

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (isCoarse) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const move = (e) => { mx.set(e.clientX); my.set(e.clientY) }
    const over = (e) => setHovering(!!e.target.closest('a, button, .tilt-card, [data-cursor-hover]'))
    const down_ = () => setDown(true)
    const up_ = () => setDown(false)

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down_)
    window.addEventListener('pointerup', up_)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down_)
      window.removeEventListener('pointerup', up_)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden="true">
      {trail.map((d, i) => (
        <motion.span
          key={i}
          className="cursor-trail"
          style={{ left: d.x, top: d.y, translateX: '-50%', translateY: '-50%' }}
          animate={{ opacity: hovering ? 0 : 1 - i * 0.17, scale: 1 - i * 0.14 }}
          transition={{ duration: 0.2 }}
        />
      ))}
      <motion.div
        className="cursor-ring"
        style={{ left: ringX, top: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovering ? 1.9 : down ? 0.8 : 1, opacity: hovering ? 1 : 0.55 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
      <motion.div
        className="cursor-dot"
        style={{ left: mx, top: my, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovering ? 0 : down ? 1.6 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}
