import './NameTrace.css'

const COLORS = ['#22d3ee', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#60a5fa']

// Pratyek letter bhovti ek rangit line firte: aadhi G, mag A, N, E, S, H
export default function NameTrace({ text = 'GANESH', className = '' }) {
  return (
    <svg className={`name-trace ${className}`} viewBox={`0 0 ${text.length * 110} 150`} role="img" aria-label={text}>
      {[...text].map((letter, n) => (
        <text key={n} x={n * 110 + 55} y="120" textAnchor="middle" style={{ '--c': COLORS[n % COLORS.length], '--d': `${n}s` }}>
          {letter}
        </text>
      ))}
    </svg>
  )
}
