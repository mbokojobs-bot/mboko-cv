// Petits blocs réutilisables pour le rendu des CV
export const contactLine = (d) =>
  [d.city, d.country, d.phone, d.email, d.linkedin, d.birthDate, d.nationality, d.driving].filter(Boolean).join('  ·  ')

export const Exp = ({ e, accent, language = 'fr' }) => (
  <div className="mb-2">
    <div className="flex items-baseline justify-between gap-2">
      <div className="font-bold text-[11px] leading-tight" style={{ color: accent }}>{e.role}</div>
      <div className="text-[9px] text-slate-500 whitespace-nowrap">{e.start || '?'} — {e.current ? (language === 'en' ? 'Present' : 'Aujourd’hui') : (e.end || '?')}</div>
    </div>
    <div className="text-[9.5px] font-semibold text-slate-600">{e.company}{e.city ? ` · ${e.city}` : ''}</div>
    {e.bullets?.filter(Boolean).length > 0 && (
      <ul className="cv-bullets text-[9px] text-slate-700 mt-0.5">
        {e.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    )}
  </div>
)

export const Edu = ({ e }) => (
  <div className="mb-1.5 flex items-baseline justify-between gap-2">
    <div>
      <div className="font-semibold text-[10px] leading-tight">{e.degree}</div>
      <div className="text-[8.5px] text-slate-600">{e.school}{e.city ? ` · ${e.city}` : ''}</div>
      {e.details && <div className="text-[9px] text-slate-600">{e.details}</div>}
    </div>
    <div className="text-[9px] text-slate-500 whitespace-nowrap">{[e.start, e.year].filter(Boolean).join(' — ')}</div>
  </div>
)

export const Section = ({ title, color, children }) => (
  <div className="mb-3">
    <div className="cv-section pb-1 mb-1.5 border-b" style={{ color, borderColor: color }}>{title}</div>
    {children}
  </div>
)

export const Skills = ({ skills, color }) => (
  <div className="flex flex-wrap gap-1">
    {(skills || []).filter(Boolean).map((s, i) => (
      <span key={i} className="rounded px-1.5 py-0.5 text-[8px] font-semibold" style={{ background: color + '1a', color }}>{s}</span>
    ))}
  </div>
)

export const Langs = ({ languages }) => (
  <ul className="text-[9px] text-slate-700 leading-snug">
    {(languages || []).filter(l => l.lang).map((l, i) => (
      <li key={i} className="flex justify-between gap-2"><span>{l.lang}</span><span className="text-slate-500">{l.level}</span></li>
    ))}
  </ul>
)

export const Certs = ({ items }) => (
  <ul className="cv-bullets text-[9px] text-slate-700">
    {(items || []).filter(Boolean).map((c, i) => <li key={i}>{c}</li>)}
  </ul>
)

export const Photo = ({ src, size = 96 }) => src ? (
  <img src={src} alt="Photo CV" className="cv-photo" style={{ width: size, height: size }} />
) : (
  <div className="cv-photo flex items-center justify-center bg-slate-200 text-slate-400" style={{ width: size, height: size, fontSize: size * 0.36 }}>👤</div>
)
