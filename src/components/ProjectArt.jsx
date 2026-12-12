// Small animated illustrations, one per project (set `art` in portfolioData.js).
const W = '#fff'
const Bars = ({ x, y, n, w = 8, gap = 6, h = 40, fill = W }) =>
  [...Array(n)].map((_, i) => (
    <rect key={i} className="art-bar" style={{ animationDelay: `${i * 0.13}s` }} x={x + i * (w + gap)} y={y - h / 2} width={w} height={h} rx={w / 2} fill={fill} opacity=".9" />
  ))

const art = {
  chat: (
    <>
      <g className="art-float"><rect x="40" y="26" width="130" height="46" rx="18" fill="#fff" opacity=".95" /><path d="M62 70l-12 16 26-12z" fill="#fff" opacity=".95" />
        <rect x="56" y="42" width="70" height="7" rx="3.5" fill="#f472b6" /><rect x="56" y="55" width="44" height="7" rx="3.5" fill="#c4b5fd" /></g>
      <g className="art-float2"><rect x="130" y="84" width="130" height="44" rx="18" fill="#22d3ee" /><path d="M244 126l12 14-26-10z" fill="#22d3ee" />
        <circle className="art-dot" cx="168" cy="106" r="5" fill="#fff" /><circle className="art-dot" style={{ animationDelay: '.2s' }} cx="190" cy="106" r="5" fill="#fff" /><circle className="art-dot" style={{ animationDelay: '.4s' }} cx="212" cy="106" r="5" fill="#fff" /></g>
      <text className="art-float2" x="236" y="38" fontSize="26">❤️</text>
    </>
  ),
  notes: (
    <>
      <g className="art-float"><rect x="52" y="22" width="92" height="116" rx="8" fill="#fff" opacity=".95" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="52" cy={40 + i * 22} r="4" fill="#0891b2" />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x="68" y={40 + i * 20} width={62 - i * 8} height="6" rx="3" fill="#a5f3fc" />)}</g>
      <g className="art-float2"><rect x="158" y="34" width="66" height="82" rx="8" fill="#fb7185" /><text x="191" y="84" fontSize="18" fontWeight="700" fill="#fff" textAnchor="middle">PDF</text></g>
      <g className="art-float" style={{ animationDelay: '.6s' }}><rect x="204" y="68" width="62" height="76" rx="8" fill="#fbbf24" /><text x="235" y="114" fontSize="18" fontWeight="700" fill="#fff" textAnchor="middle">PPT</text></g>
      <text x="238" y="34" fontSize="26" className="art-float2">🎓</text>
    </>
  ),
  nexus: (
    <>
      <circle className="art-ring" cx="150" cy="80" r="62" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <circle className="art-ring" style={{ animationDelay: '.9s' }} cx="150" cy="80" r="62" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <circle cx="150" cy="80" r="40" fill="url(#orb)" /><defs><radialGradient id="orb" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#22d3ee" /><stop offset="1" stopColor="#7c3aed" /></radialGradient></defs>
      <Bars x={126} y={80} n={5} w={6} gap={6} h={26} fill="#0b1020" />
      <text x="150" y="150" fontSize="11" fill="#fff" textAnchor="middle" opacity=".9" letterSpacing="2">HEY NEXUS</text>
    </>
  ),
  mix: (
    <>
      <g className="art-spin" style={{ transformOrigin: '110px 76px' }}><circle cx="110" cy="76" r="52" fill="#0b1020" /><circle cx="110" cy="76" r="40" fill="none" stroke="#fff" strokeOpacity=".15" /><circle cx="110" cy="76" r="26" fill="none" stroke="#fff" strokeOpacity=".15" />
        <circle cx="110" cy="76" r="17" fill="#34d399" /><circle cx="110" cy="76" r="4" fill="#0b1020" /></g>
      <Bars x={184} y={72} n={5} w={8} gap={7} h={46} />
      <rect x="176" y="116" width="86" height="6" rx="3" fill="#fff" opacity=".35" /><rect x="176" y="116" width="48" height="6" rx="3" fill="#fff" />
      <text x="232" y="34" fontSize="24" className="art-float">🎵</text>
    </>
  ),
  drop: (
    <>
      <g className="art-float"><rect x="30" y="38" width="54" height="94" rx="10" fill="#fff" opacity=".95" /><rect x="38" y="52" width="38" height="52" rx="4" fill="#67e8f9" /><circle cx="57" cy="120" r="4" fill="#94a3b8" /></g>
      <g className="art-float2"><rect x="216" y="38" width="54" height="94" rx="10" fill="#fff" opacity=".95" /><rect x="224" y="52" width="38" height="52" rx="4" fill="#c4b5fd" /><circle cx="243" cy="120" r="4" fill="#94a3b8" /></g>
      <path d="M96 85 H204" stroke="#fff" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" className="art-dash" />
      <g className="art-slide"><rect x="136" y="66" width="30" height="36" rx="5" fill="#fbbf24" /><path d="M144 80h14M144 88h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>
    </>
  ),
  dialer: (
    <>
      <g className="art-float"><rect x="100" y="12" width="100" height="136" rx="16" fill="#0b1020" opacity=".9" /><rect x="100" y="12" width="100" height="136" rx="16" fill="none" stroke="#fff" strokeOpacity=".5" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={124 + c * 26} cy={50 + r * 20} r="7" fill="#fff" opacity=".85" />))}
        <circle cx="122" cy="134" r="9" fill="#ef4444" /><circle cx="178" cy="134" r="9" fill="#22c55e" /></g>
      <text x="222" y="40" fontSize="24" className="art-float2">📞</text>
    </>
  ),
  calc: (
    <g className="art-float"><rect x="96" y="12" width="108" height="136" rx="14" fill="#fff" opacity=".95" /><rect x="106" y="22" width="88" height="26" rx="6" fill="#1e293b" /><text x="188" y="42" fontSize="16" fill="#fff" textAnchor="end" fontFamily="monospace">1337</text>
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={108 + c * 22} y={58 + r * 22} width="17" height="17" rx="5" fill={['#f472b6', '#22d3ee', '#fbbf24', '#a78bfa'][(r + c) % 4]} />))}</g>
  ),
  rps: (
    <>
      <text x="38" y="100" fontSize="52" className="art-float">✊</text><text x="118" y="104" fontSize="52" className="art-float2">✋</text><text x="198" y="100" fontSize="52" className="art-float" style={{ animationDelay: '.5s' }}>✌️</text>
    </>
  ),
}

export default function ProjectArt({ kind }) {
  return (
    <svg viewBox="0 0 300 160" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">{art[kind] || art.chat}</svg>
  )
}
