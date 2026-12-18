import { useEffect, useMemo, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import CvPreview from '../components/CvPreview'
import { LocalLink, useLocale } from '../lib/locale'
import { TEMPLATES, COLOR_THEMES } from '../data/templates'
import { exampleCv } from '../data/exampleCv'

const englishThemes = ['Emerald', 'Navy', 'Burgundy', 'Charcoal', 'Terracotta']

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
            <p className="text-sm text-slate-600">{t('CV d’exemple · Profil fictif', 'Sample CV · Fictional profile')}</p>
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
            <CvPreview fullDocument data={data} templateId={template.id} themeId={themeId} language={language} />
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
  const examples = useMemo(() => Object.fromEntries(
    TEMPLATES.map(template => [template.id, exampleCv(language, template.id)])
  ), [language])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="mb-4 text-center font-display text-4xl font-semibold text-pine-950 md:text-5xl">{t('Des modèles de CV professionnels', 'Professional CV templates')}</h1>
      <p className="mx-auto mb-8 max-w-xl text-center text-slate-600">
        {t('Explorez 12 CV remplis pour différents métiers. Choisissez une couleur et ouvrez un aperçu pour lire le CV en détail.', 'Explore 12 completed CVs for different roles. Choose a colour and open a preview to read the CV in detail.')}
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
                <CvPreview data={examples[tpl.id]} templateId={tpl.id} themeId={themeId} language={language} />
              </div>
              <button type="button" aria-label={t(`Agrandir le modèle ${tpl.name}`, `Enlarge the ${tpl.nameEn} template`)}
                className="group absolute inset-0 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-pine-800"
                onClick={() => setSelected(tpl)}>
                <span aria-hidden="true" className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-pine-800 shadow-card group-hover:bg-pine-100">
                  <Maximize2 size={16} />{t('Voir le CV', 'View CV')}
                </span>
              </button>
            </div>
            <div className="flex flex-1 flex-col items-start p-5">
              <h2 className="mb-1 font-display text-xl font-semibold text-pine-950">{t(tpl.name, tpl.nameEn)}</h2>
              <p className="mb-2 text-sm font-medium text-pine-800">{examples[tpl.id].info.title}</p>
              <p className="mb-4 flex-1 text-sm text-slate-600">{t(tpl.tagline, tpl.taglineEn)}</p>
              <LocalLink to={editorPath(tpl.id, themeId)} className="btn-ghost w-full px-3 py-2">
                {t('Utiliser ce modèle', 'Use this template')}
              </LocalLink>
            </div>
          </article>
        ))}
      </div>
      {selected && <ExampleDialog template={selected} themeId={themeId} data={examples[selected.id]} onClose={() => setSelected(null)} />}
    </div>
  )
}
