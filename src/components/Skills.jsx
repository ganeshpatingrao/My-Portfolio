import { portfolio as d } from '../data/portfolioData'
import { Section, TiltCard } from './ui'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid md:grid-cols-3 gap-6">
        {d.skills.map((g, i) => (
          <TiltCard key={g.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-7">
            <h3 className="font-display text-xl text-white mb-5">{g.title}</h3>
            <div className="flex flex-wrap gap-2">{g.items.map((s) => <span key={s} className="chip text-sm">{s}</span>)}</div>
          </TiltCard>
        ))}
      </div>
    </Section>
  )
}
