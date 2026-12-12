import { useEffect, useRef, useState } from 'react'
import './PhotoGuide.css'

// src/assets/guide madhe <name>.png takla tar to <name>.webp chya aivaji vaparla jato
const files = import.meta.glob('../assets/guide/*.{png,webp}', { eager: true, query: '?url', import: 'default' })
const photo = (n) => files[`../assets/guide/${n}.png`] || files[`../assets/guide/${n}.webp`]

// Kram <main> madhlya sections sarkha: Hero, About, Skills, Projects, Contact
const SCENES = [
  { key: 'hero' },
  { key: 'about', say: 'Hi! A bit about me 👋', icons: ['🎓', '📱', '🤖'] },
  { key: 'skills', say: 'These are my skills 💡', icons: ['🐍', '⚛️', '🎯'] },
  { key: 'projects', say: 'Check out my projects 🚀', icons: ['💻', '📱', '✨'] },
  { key: 'contact', say: "Let's work together 🤝", icons: ['✉️', '🔗', '⭐'] },
]

function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const sections = [...document.querySelectorAll('main > *')]
      let i = 0
      sections.forEach((s, n) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.5) i = n })
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) i = sections.length - 1
      // thoda scroll hotach chair jaate ani standing photo yeto
      if (window.scrollY > 10) i = Math.max(i, 1)
      setActive(Math.max(0, Math.min(i, SCENES.length - 1)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

// Starting cha chair wala figure fakt Hero var disto
export function HeroOnly({ children }) {
  const active = useActiveSection()
  return <div className={`hero-only ${active ? 'is-hidden' : ''}`}>{children}</div>
}

export default function PhotoGuide() {
  const active = useActiveSection()
  const stage = useRef(null)
  const scene = SCENES[active]

  // Mouse nusar 3D tilt
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    const move = (e) => {
      const el = stage.current
      el.style.setProperty('--ry', `${(e.clientX / window.innerWidth - 0.75) * 16}deg`)
      el.style.setProperty('--rx', `${(0.5 - e.clientY / window.innerHeight) * 6}deg`)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <aside ref={stage} className={`guide ${active ? 'is-on' : ''} scene-${scene.key}`} aria-hidden="true">
      <div className="guide-halo" />
      <div className="guide-floor" />
      <div className="guide-sparks">{[...Array(10)].map((_, n) => <i key={n} style={{ '--n': n }} />)}</div>
      <div className="guide-tilt">
        {SCENES.slice(1).map((s) => (
          <div key={s.key} className={`guide-pose pose-${s.key} ${scene.key === s.key ? 'is-active' : ''}`}>
            <img src={photo(s.key)} alt="" />
          </div>
        ))}
      </div>
      {scene.say && (
        <div key={scene.key} className="guide-extras">
          <div className="guide-flash" />
          {scene.key === 'projects' && ['ChatNova', 'NEXUS', 'CampusDrop', 'My Mix'].map((t, n) => <b key={t} className={`guide-card card-${n}`}>{t}</b>)}
          <div className="guide-say">{scene.say}</div>
          <div className="guide-point"><span>‹</span><span>‹</span><span>‹</span></div>
          {scene.icons.map((icon, n) => <span key={icon} className={`guide-icon icon-${n}`}>{icon}</span>)}
        </div>
      )}
    </aside>
  )
}
