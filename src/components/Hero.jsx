import { motion, useScroll, useTransform } from 'framer-motion'
import { portfolio as d } from '../data/portfolioData'
import { Icon, Magnetic } from './ui'
import './HeroName.css'

const first = d.name.split(' ')[0].toUpperCase()
const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']
const STEP = 1.2 // ek letter cha round (seconds)

export default function Hero() {
  const { scrollY } = useScroll()
  const nameY = useTransform(scrollY, [0, 700], [0, -140])
  const nameOp = useTransform(scrollY, [0, 520], [1, 0])
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Giant name sits BEHIND the photo (photo layer is z-5, fixed) */}
      <motion.div style={{ y: nameY, opacity: nameOp, perspective: 900 }} className="absolute inset-x-0 top-[17vh] z-[1] flex justify-center pointer-events-none select-none">
        <h1 aria-label={first} className="font-display font-bold leading-none tracking-tighter text-[#15171f] flex" style={{ fontSize: 'min(19vw, 21rem)', transformStyle: 'preserve-3d' }}>
          {[...first].map((c, i) => (
            <motion.span key={i} aria-hidden="true" className="inline-block"
              initial={{ opacity: 0, rotateX: -110, y: 80, z: -400 }} animate={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
              transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: '50% 100%' }}>
              <span className="name-letter" style={{ '--c': COLORS[i % COLORS.length] }}>
                <span className="name-ring" style={{ animation: `name-ring-${i % 6} ${first.length * STEP + 1.5}s linear 1.4s infinite` }}>{c}</span>
                <span className="name-fill">{c}</span>
              </span>
            </motion.span>
          ))}
        </h1>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 z-10 px-6 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-5 max-w-6xl mx-auto">
        <div>
          <p className="hidden sm:block text-sm text-slate-600 max-w-xs mb-3">{d.tagline}</p>
          <p className="font-mono text-[11px] tracking-wider text-slate-700 uppercase">{'</>'} {d.role}</p>
          <div className="mt-4 flex gap-3">
            {d.socials.map((s) => (
              <Magnetic key={s.name} strength={10}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} data-cursor-hover className="p-3 rounded-2xl bg-white/70 text-slate-700 border border-white hover:text-violet-600 transition"><Icon n={s.icon} /></a>
              </Magnetic>
            ))}
            <Magnetic strength={10}>
              <a href={`mailto:${d.email}`} aria-label="Email" data-cursor-hover className="p-3 rounded-2xl bg-white/70 text-slate-700 border border-white hover:text-violet-600 transition"><Icon n="mail" /></a>
            </Magnetic>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Magnetic><a href="#projects" className="btn-primary" data-cursor-hover>View My Projects</a></Magnetic>
          <Magnetic><a href="#contact" className="btn-ghost !text-slate-800 !bg-white/70 !border-white" data-cursor-hover>Contact Me</a></Magnetic>
        </div>
      </motion.div>
    </section>
  )
}
