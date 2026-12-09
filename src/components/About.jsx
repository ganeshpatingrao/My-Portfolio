import { motion } from 'framer-motion'
import { portfolio as d } from '../data/portfolioData'
import { Section } from './ui'

const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
export default function About() {
  const { bio, interests, education: e } = d.about
  return (
    <Section id="about" title="About me">
      <div className="grid md:grid-cols-5 gap-6">
        <motion.div {...rise} className="glass p-7 md:col-span-3">
          <p className="text-lg leading-relaxed max-w-prose">{bio}</p>
          <div className="mt-6 flex flex-wrap gap-2">{interests.map((i) => <span key={i} className="chip">{i}</span>)}</div>
        </motion.div>
        <motion.div {...rise} transition={{ delay: 0.15 }} className="glass p-7 md:col-span-2 border-l-2 border-l-violet-400">
          <p className="text-sm text-slate-400">Education</p>
          <h3 className="font-display text-xl text-white mt-2">{e.degree}</h3>
          <p className="mt-2">{e.school}</p>
          <p className="text-sm text-cyan-300 mt-1">{e.period}</p>
        </motion.div>
      </div>
    </Section>
  )
}
