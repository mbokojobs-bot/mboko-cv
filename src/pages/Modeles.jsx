import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import CvRenderer from '../components/CvRenderer'
import { LocalLink, useLocale } from '../lib/locale'
import { TEMPLATES, COLOR_THEMES } from '../data/templates'
import { exampleCv } from '../data/exampleCv'

const englishThemes = ['Emerald', 'Navy', 'Burgundy', 'Charcoal', 'Terracotta']

function ExampleSheet({ data, templateId, themeId, language }) {
  const frame = useRef(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 794))
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={frame} className="relative aspect-[794/1123] w-full overflow-hidden bg-white [&_.cv-photo]:object-top">
      <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
        <CvRenderer data={data} templateId={templateId} themeId={themeId} language={language} />
      </div>
    </div>
  )
}

function ExampleDialog({ template, themeId, data, onClose }) {
  const dialog = useRef(null)
  const { t, language } = useLocale()
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="model-preview-title"
      className="m-auto max-h-[94dvh] w-[min(96vw,54rem)] max-w-none overflow-hidden rounded-2xl bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-pine-950/65">
      <div className="flex max-h-[94dvh] flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
          <div>
            <p className="text-sm text-slate-600">{t('CV d’exemple', 'Sample CV')}</p>
            <h2 id="model-preview-title" className="font-display text-xl font-semibold text-pine-950">{t(template.name, template.nameEn)}</h2>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <LocalLink to={editorPath(template.id, themeId)} className="btn-primary px-3 py-2 sm:px-4">
              {t('Utiliser ce modèle', 'Use this template')}
            </LocalLink>
            <button type="button" autoFocus onClick={() => dialog.current.close()} className="editor-icon"
              aria-label={t('Fermer l’aperçu', 'Close preview')}><X size={22} /></button>
          </div>
        </div>
        <div className="border-b border-slate-200 px-4 py-2 min-[840px]:hidden">
          <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}
            className="btn-ghost gap-1.5 px-3 py-2 text-xs">
            <Maximize2 size={15} aria-hidden="true" />
            {zoomed ? t('Voir la page entière', 'Fit page to width') : t('Lire en taille réelle', 'Read at full size')}
          </button>
        </div>
        <div tabIndex={0} role="region" aria-label={t('Document CV', 'CV document')} className="overflow-auto bg-slate-100 p-2 sm:p-4">
          <div className={`mx-auto max-w-[794px] shadow-card ${zoomed ? 'min-w-[794px]' : ''}`}>
            <ExampleSheet data={data} templateId={template.id} themeId={themeId} language={language} />
          </div>
        </div>
      </div>
    </dialog>
  )
}

const editorPath = (templateId, themeId) => `/creer?modele=${templateId}&couleur=${themeId}`

export default function Modeles() {
  const { t, language } = useLocale()
  const [themeId, setThemeId] = useState(COLOR_THEMES[0].id)
  const [selected, setSelected] = useState(null)
  const data = exampleCv(language)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="mb-4 text-center font-display text-4xl font-semibold text-pine-950 md:text-5xl">{t('Des modèles de CV professionnels', 'Professional CV templates')}</h1>
      <p className="mx-auto mb-8 max-w-xl text-center text-slate-600">
        {t('Comparez 12 modèles avec un CV d’exemple. Choisissez une couleur et ouvrez l’aperçu pour lire le document.', 'Compare 12 templates with a sample CV. Pick a colour and open a preview to read the document.')}
      </p>
      <div role="group" aria-label={t('Couleur des modèles', 'Template colour')} className="mb-10 flex justify-center gap-2">
        {COLOR_THEMES.map((theme, index) => {
          const name = t(theme.name, englishThemes[index])
          return (
            <button key={theme.id} type="button" title={name} aria-label={name} aria-pressed={themeId === theme.id}
              className="grid size-11 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-pine-800"
              onClick={() => setThemeId(theme.id)}>
              <span aria-hidden="true" className={`editor-swatch ${themeId === theme.id ? 'ring-2 ring-pine-950' : ''}`} style={{ '--swatch': theme.accent }} />
            </button>
          )
        })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((tpl) => (
          <article key={tpl.id} className="card flex min-w-0 flex-col overflow-hidden">
            <div className="relative bg-pine-50/70 p-4">
              <div aria-hidden="true" className="pointer-events-none overflow-hidden rounded-sm border border-slate-200 shadow-card">
                <ExampleSheet data={data} templateId={tpl.id} themeId={themeId} language={language} />
              </div>
              <button type="button" aria-label={t(`Agrandir le modèle ${tpl.name}`, `Enlarge the ${tpl.nameEn} template`)}
                className="group absolute inset-0 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-pine-800"
                onClick={() => setSelected(tpl)}>
                <span aria-hidden="true" className="absolute bottom-6 right-6 grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-pine-800 shadow-card group-hover:bg-pine-100">
                  <Maximize2 size={17} />
                </span>
              </button>
            </div>
            <div className="flex flex-1 flex-col items-start p-5">
              <h2 className="mb-1 font-display text-xl font-semibold text-pine-950">{t(tpl.name, tpl.nameEn)}</h2>
              <p className="mb-4 flex-1 text-sm text-slate-600">{t(tpl.tagline, tpl.taglineEn)}</p>
              <LocalLink to={editorPath(tpl.id, themeId)} className="btn-ghost w-full px-3 py-2">
                {t('Utiliser ce modèle', 'Use this template')}
              </LocalLink>
            </div>
          </article>
        ))}
      </div>
      {selected && <ExampleDialog template={selected} themeId={themeId} data={data} onClose={() => setSelected(null)} />}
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
