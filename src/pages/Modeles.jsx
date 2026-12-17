import { LocalLink, useLocale } from '../lib/locale'
import { TEMPLATES, COLOR_THEMES } from '../data/templates'

export default function Modeles() {
  const { t } = useLocale()
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-display font-semibold text-pine-950 mb-6 text-center">{t("Des modèles de CV professionnels", "Professional CV templates")}</h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto text-center mb-16">{t("12 modèles originaux, 5 couleurs chacun, avec ou sans photo. Changez de modèle en un clic, sans rien retaper.", "12 original templates in 5 colours, with or without a photo. Switch templates in one click and keep your content.")}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {TEMPLATES.map((tpl) => (
          <LocalLink key={tpl.id} to={`/creer?modele=${tpl.id}`} className="card group hover:shadow-lift transition-all overflow-hidden">
            <div className="aspect-[794/600] bg-slate-50 relative p-4">
              {tpl.badge && <span className="absolute top-3 left-3 z-10 rounded-full bg-gold-400 px-3 py-1 text-[10px] font-bold text-pine-950 uppercase tracking-wide">{t(tpl.badge, tpl.badge === 'Populaire' ? 'Popular' : tpl.badge)}</span>}
              {/* Miniature du modèle */}
              <div className="h-full bg-white rounded shadow-card border border-slate-200 overflow-hidden">
                <MiniPreview layout={tpl.layout} />
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-xl font-display font-semibold text-pine-950">{t(tpl.name, tpl.nameEn)}</h2>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{t(tpl.job, tpl.jobEn)}</span>
              </div>
              <p className="text-sm text-slate-500 mb-4">{t(tpl.tagline, tpl.taglineEn)}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">{COLOR_THEMES.map((c) => <span key={c.id} className="w-4 h-4 rounded-full border border-black/10" style={{ background: c.accent }} />)}</div>
                <span className="text-xs font-bold text-pine-700 group-hover:underline">{t("Utiliser ce modèle →", "Use this template →")}</span>
              </div>
            </div>
          </LocalLink>
        ))}
      </div>
    </div>
  )
}

export function MiniPreview({ layout }) {
  const green = '#1f6f4a'
  const line = (w, c = '#e2e8f0', h = 3) => <div className="rounded-full mb-1.5" style={{ width: w, height: h, background: c }} />
  if (layout === 'sidebar-photo') return (
    <div className="flex h-full">
      <div className="w-1/3 p-2" style={{ background: green + '22' }}>
        <div className="w-8 h-8 rounded-full bg-slate-200 mx-auto mb-2" />
        {line('80%', green)}{line('60%')}{line('70%')}{line('50%')}
      </div>
      <div className="flex-1 p-2">{line('90%', green, 5)}{line('50%')}{line('95%')}{line('85%')}{line('90%')}{line('40%')}{line('95%')}{line('85%')}</div>
    </div>
  )
  if (layout === 'banner') return (
    <div className="h-full">
      <div className="p-3 mb-2" style={{ background: green }}><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-white/40" /><div className="flex-1">{line('60%', '#fff', 4)}{line('40%', '#ffffff80')}</div></div></div>
      <div className="px-3">{line('95%')}{line('90%')}{line('40%', green)}{line('95%')}{line('85%')}{line('90%')}</div>
    </div>
  )
  if (layout === 'timeline') return (
    <div className="p-3 h-full">{line('50%', green, 5)}{line('70%')}
      <div className="ml-2 border-l-2 pl-2 mt-2" style={{ borderColor: green }}>{line('80%')}{line('60%')}{line('90%')}{line('50%')}</div>
      <div className="ml-2 border-l-2 pl-2 mt-2" style={{ borderColor: green }}>{line('85%')}{line('60%')}{line('90%')}</div>
    </div>
  )
  if (layout === 'kpi') return (
    <div className="p-3 h-full">{line('60%', green, 5)}{line('80%')}
      <div className="flex gap-1 my-2">{[1, 2, 3].map((i) => <div key={i} className="flex-1 rounded p-1" style={{ background: green + '22' }}>{line('70%', green, 4)}{line('50%')}</div>)}</div>
      {line('95%')}{line('90%')}{line('85%')}{line('95%')}
    </div>
  )
  return (
    <div className="p-3 h-full text-center">
      {line('50%', green, 5)}{line('70%', '#cbd5e1')}
      <div className="flex gap-2 mt-3 text-left">
        <div className="flex-1">{line('95%')}{line('90%')}{line('85%')}{line('90%')}{line('80%')}{line('95%')}{line('90%')}</div>
        <div className="w-1/3">{line('80%', green)}{line('70%')}{line('75%')}{line('60%')}{line('70%')}</div>
      </div>
    </div>
  )
}
