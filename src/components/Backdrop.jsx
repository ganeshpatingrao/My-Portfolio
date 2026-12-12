import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'

const Scene = lazy(() => import('./Scene'))
const clouds = [
  { t: '8%', l: '-8%', w: 420, h: 140, d: 1.0, dur: 60 },
  { t: '30%', l: '62%', w: 520, h: 160, d: 1.4, dur: 75 },
  { t: '55%', l: '5%', w: 600, h: 180, d: 0.8, dur: 90 },
  { t: '75%', l: '55%', w: 480, h: 150, d: 1.2, dur: 70 },
  { t: '18%', l: '35%', w: 300, h: 100, d: 1.7, dur: 50 },
]

function Cloud({ c, scrollY, h }) {
  const y = useTransform(scrollY, [0, h * 1.2], [0, -h * 0.5 * c.d])
  return (
    <motion.div style={{ y, top: c.t, left: c.l, width: c.w, height: c.h }} className="absolute">
      <div className="cloud-drift relative w-full h-full" style={{ animationDuration: `${c.dur}s` }}>
        <span className="absolute inset-x-0 bottom-0 h-3/5 rounded-full bg-white/90 blur-xl" />
        <span className="absolute left-[12%] bottom-[25%] w-2/5 h-4/5 rounded-full bg-white/90 blur-xl" />
        <span className="absolute right-[15%] bottom-[22%] w-1/3 h-3/4 rounded-full bg-white/80 blur-xl" />
      </div>
    </motion.div>
  )
}

// Sky with clouds at the top of the page; as you scroll you fall into the 3D night scene.
export default function Backdrop() {
  const { scrollY } = useScroll()
  const [h, setH] = useState(800), [on, setOn] = useState(false)
  useEffect(() => {
    const f = () => setH(window.innerHeight)
    f(); window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  useMotionValueEvent(scrollY, 'change', (v) => setOn(v > h * 0.3))
  const sky = useTransform(scrollY, [h * 0.1, h * 0.95], [1, 0])
  const night = useTransform(scrollY, [h * 0.4, h * 1.2], [0, 1])
  return (
    <>
      <motion.div style={{ opacity: sky }} className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#cfe3ff 0%,#e8f2ff 45%,#f7fbff 100%)' }} />
        {clouds.map((c, i) => <Cloud key={i} c={c} scrollY={scrollY} h={h} />)}
      </motion.div>
      <motion.div style={{ opacity: night }} className="fixed inset-0 z-[1]" aria-hidden="true">
        <Suspense fallback={null}><Scene active={on} /></Suspense>
      </motion.div>
    </>
  )
}
