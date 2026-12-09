import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { portfolio as d } from '../data/portfolioData'
import { Icon, Magnetic } from './ui'

const links = ['About', 'Skills', 'Projects', 'Contact']

function NavLink({ l, onClick }) {
  return (
    <a href={`#${l.toLowerCase()}`} onClick={onClick} data-cursor-hover className="relative group hover:text-white transition">
      {l}
      <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-300 group-hover:w-full" />
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="max-w-6xl mx-auto mt-3 mx-3 px-5 py-3 glass flex items-center justify-between">
        <Magnetic strength={10}>
          <a href="#home" data-cursor-hover className="font-display font-bold text-white">{d.name}</a>
        </Magnetic>
        <nav className="hidden md:flex gap-7 text-sm">
          {links.map((l) => <NavLink key={l} l={l} />)}
        </nav>
        <button className="md:hidden text-white" aria-label="Menu" data-cursor-hover onClick={() => setOpen(!open)}>
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.25 }} className="inline-block"><Icon n={open ? 'close' : 'menu'} /></motion.span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0% round 16px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0% round 16px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden glass mx-3 mt-2 p-4 flex flex-col gap-3 overflow-hidden"
          >
            {links.map((l) => <NavLink key={l} l={l} onClick={() => setOpen(false)} />)}
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div style={{ scaleX: w }} className="absolute -bottom-1 inset-x-0 h-0.5 origin-left bg-gradient-to-r from-cyan-400 to-violet-500" />
    </header>
  )
}
