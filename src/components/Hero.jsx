import { lazy, Suspense, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { portfolio as d } from '../data/portfolioData'
import { Icon, Magnetic } from './ui'

const Scene = lazy(() => import('./Scene'))

export default function Hero() {
  const ref = useRef()
  const on = useInView(ref, { margin: '100px' }) // pauses the 3D loop when off-screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ y: sceneY, opacity: sceneOpacity }} className="absolute inset-0">
        <Suspense fallback={null}><Scene active={on} /></Suspense>
      </motion.div>
      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 max-w-6xl mx-auto w-full px-6 pt-24 pointer-events-none">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="max-w-2xl">
          <p className="text-cyan-300 mb-4">Hi, I'm</p>
          <h1 className="font-display font-bold text-white text-5xl md:text-7xl leading-[1.05]">{d.name}</h1>
          <p className="grad font-display text-xl md:text-2xl font-medium mt-5">{d.role}</p>
          <p className="mt-5 text-lg text-slate-400 max-w-xl">{d.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-4 pointer-events-auto">
            <Magnetic><a href="#projects" className="btn-primary" data-cursor-hover>View My Projects</a></Magnetic>
            <Magnetic><a href="#contact" className="btn-ghost text-white" data-cursor-hover>Contact Me</a></Magnetic>
          </div>
          <div className="mt-8 flex gap-3 pointer-events-auto">
            {d.socials.map((s) => (
              <Magnetic key={s.name} strength={10}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="glass p-3 hover:text-cyan-300 transition" data-cursor-hover><Icon n={s.icon} /></a>
              </Magnetic>
            ))}
            <Magnetic strength={10}>
              <a href={`mailto:${d.email}`} aria-label="Email" className="glass p-3 hover:text-cyan-300 transition" data-cursor-hover><Icon n="mail" /></a>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-500 pointer-events-none"
      >
        <span className="text-xs tracking-wide">scroll</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <span className="w-1 h-1.5 rounded-full bg-cyan-300" />
        </motion.div>
      </motion.div>
    </section>
  )
}
