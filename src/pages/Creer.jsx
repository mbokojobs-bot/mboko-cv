import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Download, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { TEMPLATES, COLOR_THEMES, getTemplate, getTheme } from '../data/templates'
import { CV_FONTS, getCvFont } from '../data/cvFonts'
import { loadCv } from '../lib/cvDraft'
import { useLocale } from '../lib/locale'
import CvRenderer from '../components/CvRenderer'
import CvPreview from '../components/CvPreview'
import EditorSteps from '../components/EditorSteps'
import { Field } from '../components/EditorFields'

const steps = [
  ['Vous', 'You'], ['Profil', 'Profile'], ['Expériences', 'Experience'], ['Formation', 'Education'],
  ['Compétences', 'Skills'], ['Langues', 'Languages'], ['En plus', 'Extras'], ['Modèle', 'Template'],
]
const englishThemes = ['Emerald', 'Navy', 'Burgundy', 'Charcoal', 'Terracotta']

function FontSelect({ cv, setCv, t }) {
  return (
    <label className="block max-w-xs">
      <span className="label">{t('Police du CV', 'CV font')}</span>
      <select className="field" value={cv.fontId} style={{ fontFamily: getCvFont(cv.fontId)?.family }}
        onChange={event => {
          const fontId = event.target.value
          setCv(current => ({ ...current, fontId }))
        }}>
        <option value="">{t('Police du modèle', 'Template default')}</option>
        {CV_FONTS.map(font => <option key={font.id} value={font.id} style={{ fontFamily: font.family }}>{font.name}</option>)}
      </select>
    </label>
  )
}

function Preview({ cv, setCv, paid, language, cvLanguage, t, showFont = true }) {
  const [selecting, setSelecting] = useState(false)
  const template = getTemplate(cv.templateId)
  const theme = getTheme(cv.themeId)
  const currentName = language === 'en' ? (template.nameEn ?? template.name) : template.name

  return (
    <aside aria-label={t('Aperçu du CV', 'CV preview')} className="min-w-0 space-y-3 lg:sticky lg:top-24">
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={t('Couleur du CV', 'CV colour')} className="flex gap-2">
          {COLOR_THEMES.map((color, index) => {
            const name = t(color.name, englishThemes[index])
            return <button type="button" key={color.id} className="editor-swatch" title={name} aria-label={name}
              aria-pressed={color.id === theme.id} style={{ '--swatch': color.accent }}
              onClick={() => setCv(current => ({ ...current, themeId: color.id }))} />
          })}
        </div>
        <button type="button" className="btn-ghost px-3 py-2 text-xs" aria-expanded={selecting} onClick={() => setSelecting(!selecting)}>
          {t('Modèle', 'Template')}{': '}{currentName}<ChevronDown size={14} />
        </button>
        {selecting && (
          <div className="absolute right-0 top-full z-10 mt-2 grid w-full max-w-xs grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-card">
            {TEMPLATES.map(item => (
              <button type="button" key={item.id} aria-pressed={item.id === template.id} className="rounded-lg px-2 py-2 text-left text-sm hover:bg-pine-50 aria-pressed:bg-pine-100"
                onClick={() => { setCv(current => ({ ...current, templateId: item.id })); setSelecting(false) }}>
                {t(item.name, item.nameEn ?? item.name)}
              </button>
            ))}
          </div>
        )}
      </div>
      {showFont && <FontSelect cv={cv} setCv={setCv} t={t} />}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
        <CvPreview data={cv} templateId={cv.templateId} themeId={cv.themeId} watermarked={!paid} language={cvLanguage} />
      </div>
    </aside>
  )
}

export default function Creer() {
  const [params] = useSearchParams()
  return <Wizard key={params.get('id') ?? 'draft'} params={params} />
}

function Wizard({ params }) {
  const { language, t, href } = useLocale()
  const { user, credits, isPro, cvs, saveCv, unlockCv, unlocked, demoEnabled, paymentLoading, toast } = useApp()
  const navigate = useNavigate()
  const [cv, setCv] = useState(() => loadCv(params.get('id'), cvs, params, language))
  const [step, setStep] = useState(0)
  const [saved, setSaved] = useState(false)
  const [viewing, setViewing] = useState(false)
  const [printCv, setPrintCv] = useState(null)
  const downloadLock = useRef(false)
  const form = useRef(null)
  const [alerts, setAlerts] = useState([])
  const cvLanguage = cv.locale || language
  const activeTemplate = getTemplate(cv.templateId)
  const paid = unlocked?.includes(cv.id) || (demoEnabled && cv.paid)
  const canDownload = paid || (user && (isPro || credits > 0))
  const review = useRef(null)

  useEffect(() => {
    if (viewing && !review.current.open) review.current.showModal()
    else if (!viewing && review.current.open) review.current.close()
  }, [viewing])

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem('moncv.draft', JSON.stringify(cv))
        setSaved(true)
      } catch { setSaved(false) }
    }, 220)
    return () => clearTimeout(timer)
  }, [cv])

  useEffect(() => {
    const templateId = params.get('modele')
    const themeId = params.get('couleur')
    if (templateId || themeId) setCv(current => ({
      ...current, templateId: templateId || current.templateId, themeId: themeId || current.themeId,
    }))
  }, [params])

  const persist = (value = cv) => {
    saveCv(value)
    try { localStorage.setItem('moncv.draft', JSON.stringify(value)) } catch {}
  }

  const move = (index) => {
    persist()
    setAlerts([])
    setViewing(false)
    setStep(index)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function next(event) {
    event.preventDefault()
    const missing = []
    if (step === 0) {
      const fields = [
        ['firstName', t('prénom', 'first name')], ['lastName', t('nom', 'last name')],
        ['title', t('poste recherché', 'target job')], ['birthDate', t('date de naissance', 'date of birth')],
        ['phone', t('téléphone', 'phone')], ['city', t('ville', 'city')], ['country', t('pays', 'country')],
      ]
      missing.push(...fields.filter(([field]) => !cv.info[field].trim()).map(([, label]) => label))
    }
    if (step === 2 && cv.experiences.filter(item => item.role?.trim() && item.company?.trim()).length < 3) {
      missing.push(t('au moins 3 expériences (stages et bénévolat compris)', 'at least 3 experiences (including internships and volunteering)'))
    }
    if (step === 3 && cv.education.filter(item => item.degree?.trim() && item.school?.trim()).length < 2) {
      missing.push(t('au moins 2 formations', 'at least 2 education entries'))
    }
    if (step === 4 && cv.skills.filter(item => item.trim()).length < 2) {
      missing.push(t('au moins 2 compétences', 'at least 2 skills'))
    }
    if (missing.length) {
      setAlerts(missing)
      form.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    if (step === 7) { persist(); setViewing(true); return }
    move(step + 1)
  }

  async function download(ats = false) {
    if (paymentLoading || downloadLock.current) return
    if (!canDownload) {
      persist()
      navigate(href('/paiement?offre=A'))
      return
    }
    downloadLock.current = true
    try {
      if (!paid && !await unlockCv(cv.id)) return
      const updated = { ...cv, paid: demoEnabled || cv.paid, downloadsLeft: Math.max(0, cv.downloadsLeft - 1) }
      setCv(updated)
      persist(updated)
      flushSync(() => setPrintCv({ data: updated, ats }))
      await document.fonts.ready
      window.print()
    } finally {
      setPrintCv(null)
      downloadLock.current = false
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
        <div>
          <div className="mb-5 space-y-3">
            <button type="button" onClick={() => step ? move(step - 1) : navigate(href('/'))} className="flex items-center gap-2 text-sm font-semibold text-pine-800"><ArrowLeft size={16} />{t('Retour', 'Back')}</button>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <p className="font-bold text-pine-900">{t(`Étape ${step + 1} sur 8`, `Step ${step + 1} of 8`)} · {t(...steps[step])}</p>
              <span role="status" className="flex items-center gap-1 text-xs text-slate-500">{saved && <><Check size={13} />{t('Enregistré sur ce téléphone', 'Saved on this device')}</>}</span>
            </div>
            <progress className="editor-progress" aria-label={t('Progression', 'Progress')} value={step + 1} max={8} />
          </div>
          <form ref={form} onSubmit={next} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            {alerts.length > 0 && (
              <div role="alert" className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
                {t('Il manque des informations pour continuer', 'Please complete these fields to continue')}
                <ul className="ml-5 list-disc">{alerts.map(alert => <li key={alert}>{alert}</li>)}</ul>
              </div>
            )}
            <div className="space-y-4">
              {step < 7 ? <EditorSteps step={step} cv={cv} setCv={setCv} t={t} language={language} toast={toast} /> : <>
                <h1 className="editor-title">{t('Choisissez votre modèle', 'Choose your template')}</h1>
                <p className="editor-description">{t('Votre CV s’affiche dans chaque modèle. Changez quand vous voulez, sans rien retaper.', 'See your CV in each template. You can switch anytime and keep what you wrote.')}</p>
                <button type="button" className="btn-ghost px-3 py-2" onClick={() => {
                  const job = cv.info.title.toLowerCase()
                  const templateId = /dev|tech|software|data/.test(job) ? 'tech' : /soin|infirm|nurse|health/.test(job) ? 'soin' :
                    /stagi|intern|étudiant|student/.test(job) ? 'premier' : /manag|direct/.test(job) ? 'direction' : 'emeraude'
                  setCv(current => ({ ...current, templateId }))
                }}>{t('Choisissez pour moi', 'Choose for me')}</button>
                <div role="group" aria-label={t('Couleur', 'Colour')} className="flex items-center gap-2">
                  <span className="mr-1 text-sm font-semibold">{t('Couleur', 'Colour')}</span>
                  {COLOR_THEMES.map((color, index) => (
                    <button type="button" key={color.id} aria-label={t(color.name, englishThemes[index])} aria-pressed={cv.themeId === color.id}
                      className="editor-swatch" style={{ '--swatch': color.accent }} onClick={() => setCv(current => ({ ...current, themeId: color.id }))} />
                  ))}
                </div>
                <div role="group" aria-label={t('Langue du CV', 'CV language')}>
                  <span className="mr-2 text-sm font-semibold">{t('Langue du CV', 'CV language')}</span>
                  {['fr', 'en'].map(locale => <button key={locale} type="button" className="chip ml-1 aria-pressed:bg-pine-800 aria-pressed:text-white"
                    aria-pressed={cvLanguage === locale} onClick={() => setCv(current => ({ ...current, locale }))}>{locale.toUpperCase()}</button>)}
                  <p className="mt-2 text-xs text-slate-500">{t('Les titres des rubriques s’adaptent. Vos textes restent comme vous les avez écrits.', 'Section headings change. The text you enter stays as you wrote it.')}</p>
                </div>
                <FontSelect cv={cv} setCv={setCv} t={t} />
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {TEMPLATES.map(template => <button type="button" key={template.id} aria-pressed={activeTemplate.id === template.id}
                    onClick={() => setCv(current => ({ ...current, templateId: template.id }))}
                    className="rounded-lg border border-slate-200 bg-white p-2 text-xs font-semibold aria-pressed:border-pine-700 aria-pressed:bg-pine-50">
                    <div aria-hidden="true" className="mb-2 overflow-hidden rounded-sm border border-slate-200">
                      <CvPreview data={cv} templateId={template.id} themeId={cv.themeId} language={cvLanguage} />
                    </div>
                    {t(template.name, template.nameEn)}
                  </button>)}
                </div>
                <p className="text-sm text-slate-600">{t(activeTemplate.name, activeTemplate.nameEn)} · {t(activeTemplate.tagline, activeTemplate.taglineEn)}</p>
              </>}
            </div>
            <div className="mt-6 flex justify-between gap-2">
              {step > 0 && <button type="button" onClick={() => move(step - 1)} className="btn-ghost"><ArrowLeft size={16} />{t('Retour', 'Back')}</button>}
              <button type="submit" className="btn-primary ml-auto">{step < 7 ? t('Continuer', 'Continue') : t('Voir l’aperçu', 'See preview')}<ArrowRight size={16} /></button>
            </div>
          </form>
        </div>
        <Preview cv={cv} setCv={setCv} paid={paid} language={language} cvLanguage={cvLanguage} t={t} showFont={step < 7} />
      </div>
      <dialog ref={review} aria-labelledby="cv-review-title" onClose={() => setViewing(false)}
        className="max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl rounded-2xl bg-white p-5 shadow-xl backdrop:bg-slate-950/50 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="cv-review-title" className="editor-title">{t('Aperçu de votre CV', 'Preview your CV')}</h2>
            {!paid && <p className="editor-description mt-2">{t('Aperçu gratuit : le filigrane disparaît sur le PDF téléchargé.', 'Free preview: the watermark is removed from the downloaded PDF.')}</p>}
          </div>
          <button type="button" className="btn-ghost px-3 py-2" aria-label={t('Fermer', 'Close')} onClick={() => setViewing(false)}><X size={20} /></button>
        </div>
        {viewing && <div className="grid items-start gap-6 lg:grid-cols-[1fr_0.62fr]">
          <Preview cv={cv} setCv={setCv} paid={paid} language={language} cvLanguage={cvLanguage} t={t} />
          <div className="space-y-4 rounded-xl bg-pine-50 p-5">
            {!user && <p className="text-sm text-slate-700">{t('Pour télécharger, créez votre compte gratuit : votre CV y est gardé.', 'Create your free account to download and keep your CV.')}</p>}
            <Field label={t('Nom du document', 'Document name')} value={cv.title} onChange={event => setCv(current => ({ ...current, title: event.target.value }))} />
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-ghost" onClick={() => setViewing(false)}>{t('Modifier', 'Edit')}</button>
              <button type="button" onClick={() => download()} className="btn-primary" disabled={paymentLoading}>
                <Download size={18} />{t('Télécharger mon CV', 'Download my CV')}
              </button>
            </div>
            {canDownload && <button type="button" className="btn-ghost" onClick={() => download(true)}>{t('Télécharger la version ATS', 'Download ATS version')}</button>}
          </div>
        </div>}
      </dialog>
      <div id="cv-print-root" className="hidden print:block">
        <CvRenderer data={printCv?.data || cv} templateId={cv.templateId} themeId={cv.themeId} watermarked={!printCv && !paid} language={cvLanguage} ats={printCv?.ats} />
      </div>
    </div>
  )
}

