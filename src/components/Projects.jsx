import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { portfolio as d } from '../data/portfolioData'
import { Icon, Magnetic, Section, TiltCard } from './ui'
import ProjectArt from './ProjectArt'

const filters = ['All', ...new Set(d.projects.map((p) => p.category))]

// Project cover: your own screenshot (image field in portfolioData.js) or, by default, an animated illustration related to the project.
function Cover({ p, h }) {
  return (
    <div className={`relative ${h} rounded-xl bg-gradient-to-br ${p.accent} overflow-hidden`}>
      {p.image ? <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" /> : (
        <ProjectArt kind={p.art} />
      )}
    </div>
  )
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
        initial={{ y: 50, scale: 0.85, opacity: 0, rotateX: -18 }}
        animate={{ y: 0, scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ y: 30, scale: 0.9, opacity: 0, rotateX: 12 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{ transformPerspective: 1400, transformOrigin: 'top center' }}
        className="glass !bg-[#0b0d1f]/95 max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 md:p-8 relative">
        <button onClick={onClose} aria-label="Close" data-cursor-hover className="absolute top-4 right-4 hover:text-white transition hover:rotate-90 duration-300"><Icon n="close" /></button>
        <div className="mb-6"><Cover p={p} h="h-44" /></div>
        <h3 className="font-display text-2xl text-white">{p.title}</h3>
        <p className="mt-3">{p.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <h4 className="text-white mt-6 mb-2 font-medium">Key features</h4>
        <ul className="space-y-1.5 list-disc pl-5 marker:text-cyan-300">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className="flex flex-wrap gap-3 mt-7">
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost text-white"><Icon n="github" /> GitHub repo</a>}
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary">Live demo</a>}
          {!p.github && !p.demo && <p className="text-sm text-slate-500"></p>}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [f, setF] = useState('All'), [sel, setSel] = useState(null)
  const list = d.projects.filter((p) => f === 'All' || p.category === f)
  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((x) => (
          <Magnetic key={x} strength={8}>
            <motion.button whileTap={{ scale: 0.92 }} onClick={() => setF(x)} data-cursor-hover
              className={`px-4 py-2 rounded-full text-sm border transition ${f === x ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-ink border-transparent' : 'glass hover:text-white'}`}>{x}</motion.button>
          </Magnetic>
        ))}
      </div>
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <TiltCard key={p.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => setSel(p)} className="glass p-5 cursor-pointer hover:border-violet-400/50 transition-colors">
              <Cover p={p} h="h-40" />
              <div className="flex items-center justify-between mt-4">
                <h3 className="font-display text-lg text-white">{p.title}</h3>
                {p.template && <span className="text-xs text-slate-500">Template</span>}
              </div>
              <p className="text-sm mt-1 text-slate-400">{p.summary}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </TiltCard>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{sel && <Modal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </Section>
  )
}
