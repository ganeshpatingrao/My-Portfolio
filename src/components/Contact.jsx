import { useState } from 'react'
import { portfolio as d } from '../data/portfolioData'
import { Icon, Magnetic, Section } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false), [st, setSt] = useState('')
  const c = d.contact
  const copy = async () => {
    try { await navigator.clipboard.writeText(d.email) } catch {
      const t = document.createElement('textarea'); t.value = d.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 1800)
  }
  const submit = async (e) => {
    e.preventDefault()
    const form = e.target, f = Object.fromEntries(new FormData(form))
    if (c.mode === 'web3forms') {
      setSt('sending')
      try {
        const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, access_key: c.web3formsKey }) })
        const j = await r.json(); setSt(j.success ? 'sent' : 'error'); if (j.success) form.reset()
      } catch { setSt('error') }
    } else {
      window.location.href = `mailto:${d.email}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}`
    }
  }
  return (
    <Section id="contact" title="Let's talk">
      <div className="grid md:grid-cols-5 gap-6">
        <div className="glass p-7 md:col-span-2 self-start">
          <p>Open to internships, freelance work and interesting side projects.</p>
          <button onClick={copy} data-cursor-hover className="btn-ghost text-white w-full mt-6 justify-between">
            <span className="truncate">{d.email}</span><Icon n={copied ? 'check' : 'copy'} className={`w-5 h-5 ${copied ? 'text-emerald-400' : ''}`} />
          </button>
          <p className="h-5 text-sm text-emerald-400 mt-2" aria-live="polite">{copied ? 'Email copied' : ''}</p>
          <div className="flex gap-3 mt-3">
            {d.socials.map((s) => (
              <Magnetic key={s.name} strength={10}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} data-cursor-hover className="glass p-3 hover:text-cyan-300 transition"><Icon n={s.icon} /></a>
              </Magnetic>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="glass p-7 md:col-span-3 space-y-4">
          <input className="input" name="name" placeholder="Your name" required />
          <input className="input" name="email" type="email" placeholder="Your email" required />
          <textarea className="input min-h-32" name="message" placeholder="Your message" required />
          <Magnetic strength={8}><button className="btn-primary" data-cursor-hover disabled={st === 'sending'}>{st === 'sending' ? 'Sending…' : 'Send message'}</button></Magnetic>
          {st === 'sent' && <p className="text-emerald-400 text-sm">Message sent. Thanks for reaching out.</p>}
          {st === 'error' && <p className="text-pink-400 text-sm">Could not send. Check your Web3Forms key or email me directly.</p>}
        </form>
      </div>
      <footer className="mt-20 text-center text-sm text-slate-500">© {new Date().getFullYear()} {d.name}. Built with React, Three.js and Framer Motion.</footer>
    </Section>
  )
}
