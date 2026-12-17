import { useState } from 'react'
import { Camera, ChevronDown, Sparkles, X } from 'lucide-react'
import { Entries, Field, Tags } from './EditorFields'
import { levels, newEducation, newExperience, newLanguage, importCv } from '../lib/cvDraft'
import { improveBullet, improveSummary, suggestSkills } from '../lib/ai'

export default function EditorSteps({ step, cv, setCv, t, language, toast }) {
  const [source, setSource] = useState('')
  const [showSkills, setShowSkills] = useState(false)
  const update = patch => setCv(current => ({ ...current, ...patch }))
  const setInfo = patch => setCv(current => ({ ...current, info: { ...current.info, ...patch } }))
  const infoField = (key, label, props) => <Field label={label} value={cv.info[key]} onChange={event => setInfo({ [key]: event.target.value })} {...props} />
  const itemField = (item, change, key, label, props) => <Field label={label} value={item[key] ?? ''} onChange={event => change({ [key]: event.target.value })} {...props} />
  const help = (label, onClick) => <button type="button" className="btn-ghost px-3 py-2" onClick={onClick}><Sparkles size={15} className="text-gold-600" />{label}</button>
  const improveEnglish = text => text.trim().replace(/^\s*I\s+/i, '').replace(/^./u, char => char.toUpperCase())

  function photo(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      toast(t('Choisissez une image de 2 Mo maximum.', 'Choose an image under 2 MB.'), 'error')
      return
    }
    const reader = new FileReader()
    reader.onload = () => setInfo({ photo: reader.result })
    reader.onerror = () => toast(t('Impossible de lire la photo.', 'Could not read the photo.'), 'error')
    reader.readAsDataURL(file)
  }

  function applyImport(event) {
    if (!source.trim()) return
    setCv(current => importCv(source, current))
    setSource('')
    event.currentTarget.closest('details').open = false
    toast(t('Texte importé. Vérifiez les informations à chaque étape.', 'Text imported. Review your details at each step.'))
  }

  switch (step) {
    case 0:
      return (
        <div className="space-y-5">
          <details className="group rounded-xl border border-pine-200 bg-pine-50 px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-pine-900">
              <Sparkles size={16} /><span className="flex-1">{t('Vous avez déjà votre CV en texte ? Collez-le ici', 'Already have your CV as text? Paste it here')}</span>
              <ChevronDown size={16} className="group-open:rotate-180" />
            </summary>
            <div className="mt-3 space-y-3">
              <p className="text-sm text-slate-600">{t('Collez votre CV avec ses rubriques, puis vérifiez les informations importées.', 'Paste your CV with its section headings, then review the imported details.')}</p>
              <Field label={t('Tout votre CV en texte', 'Your whole CV as text')} multiline value={source} onChange={event => setSource(event.target.value)}
                placeholder={t('Awa Koffi, comptable, Cotonou\nCompétences : Excel, Sage\nLangues : français, fon', 'Awa Koffi, accountant, Cotonou\nSkills: Excel, Sage\nLanguages: French, Fon')} />
              <button type="button" className="btn-primary py-2" disabled={!source.trim()} onClick={applyImport}>{t('Remplir mon CV', 'Fill in my CV')}</button>
            </div>
          </details>
          <h1 className="editor-title">{t('Parlons de vous', 'Tell us about you')}</h1>
          <p className="editor-description">{t('Ces informations apparaissent en haut de votre CV. Les champs sans la mention « facultatif » sont obligatoires.', 'This information appears at the top of your CV. Complete each field marked as required.')}</p>
          <div>
            <p className="mb-2 text-sm font-semibold">{t('Votre photo (facultatif)', 'Your photo (optional)')}</p>
            <div className="flex items-center gap-3">
              {cv.info.photo ? <img className="h-14 w-14 rounded-full object-cover" src={cv.info.photo} alt={t('Photo du CV', 'CV portrait')} /> :
                <span className="grid h-14 w-14 place-items-center rounded-full bg-pine-50 text-pine-700"><Camera size={22} /></span>}
              <label className="btn-ghost cursor-pointer px-3 py-2 focus-within:ring-2 focus-within:ring-pine-600">
                <input className="sr-only" type="file" accept="image/*" onChange={photo} />
                {cv.info.photo ? t('Changer la photo', 'Change photo') : t('Ajouter une photo', 'Add a photo')}
              </label>
              {cv.info.photo && <button type="button" className="editor-icon" onClick={() => setInfo({ photo: '' })} aria-label={t('Retirer la photo', 'Remove photo')}><X size={16} /></button>}
            </div>
            <p className="mt-2 text-xs text-slate-500">{t('Une photo nette, de face, sur fond uni.', 'Use a clear, front-facing photo with a plain background.')}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {infoField('firstName', t('Prénom', 'First name'), { autoComplete: 'given-name', required: true })}
            {infoField('lastName', t('Nom', 'Last name'), { autoComplete: 'family-name', required: true })}
            {infoField('title', t('Poste recherché', 'Target job'), { required: true, group: 'sm:col-span-2', placeholder: t('Ex. : Comptable, Infirmière, Développeur web', 'E.g. Accountant, Nurse, Web developer') })}
            {infoField('birthDate', t('Date de naissance', 'Date of birth'), { required: true, group: 'sm:col-span-2', placeholder: t('Ex. : 12 mars 1998', 'E.g. 12 March 1998') })}
            {infoField('email', t('Email (facultatif)', 'Email (optional)'), { type: 'email', autoComplete: 'email' })}
            {infoField('phone', t('Téléphone', 'Phone'), { type: 'tel', autoComplete: 'tel', required: true })}
            {infoField('city', t('Ville', 'City'), { autoComplete: 'address-level2', required: true })}
            {infoField('country', t('Pays', 'Country'), { autoComplete: 'country-name', required: true })}
            {infoField('linkedin', t('LinkedIn ou site (facultatif)', 'LinkedIn or website (optional)'), { group: 'sm:col-span-2', placeholder: 'linkedin.com/in/…' })}
          </div>
        </div>
      )
    case 1: {
      const summary = () => {
        if (language === 'fr') return improveSummary(cv.info.summary, cv.info.title)
        if (cv.info.summary.trim()) return cv.info.summary.trim().replace(/^./u, char => char.toUpperCase())
        const role = cv.info.title.trim()
        return role ? `Seeking a position as ${role}.` : ''
      }
      return (
        <>
          <h1 className="editor-title">{t('Votre profil en 2 ou 3 phrases', 'Your profile in 2 or 3 sentences')}</h1>
          <p className="editor-description">{t('Qui êtes-vous, que savez-vous faire, que cherchez-vous ?', 'Who are you, what can you do, and what are you looking for?')}</p>
          {infoField('summary', t('Résumé de profil', 'Profile summary'), { multiline: true, placeholder: t('Ex. : Comptable avec 4 ans d’expérience en cabinet.', 'E.g. Accountant with four years of experience in a firm.') })}
          {help(t('Aide à la rédaction', 'Writing help'), () => setInfo({ summary: summary() }))}
        </>
      )
    }
    case 2:
      return (
        <>
          <h1 className="editor-title">{t('Vos expériences', 'Your work experience')}</h1>
          <p className="editor-description">{t('Commencez par la plus récente. Stages, petits boulots et bénévolat comptent aussi.', 'Start with the most recent. Internships, part-time jobs and volunteering count too.')}</p>
          <Entries items={cv.experiences} t={t} label={t('Ajouter une expérience', 'Add experience')} empty={t("Aucune expérience pour l’instant.", 'No experience added yet.')}
            getTitle={item => item.role || t('Nouvelle expérience', 'New experience')} add={newExperience} setItems={experiences => update({ experiences })}>
            {(item, change) => <>
              {itemField(item, change, 'role', t('Poste occupé', 'Job title'))}
              {itemField(item, change, 'company', t('Entreprise ou organisation', 'Company or organisation'))}
              {itemField(item, change, 'city', t('Ville (facultatif)', 'City (optional)'))}
              <div className="grid grid-cols-2 gap-3">
                {itemField(item, change, 'start', t('Début', 'Start'), { placeholder: t('Ex. : mars 2021', 'E.g. March 2021') })}
                {itemField(item, change, 'end', t('Fin', 'End'), { disabled: item.current, placeholder: t('Ex. : juin 2024', 'E.g. June 2024') })}
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={item.current} onChange={event => change({ current: event.target.checked })} />{t('J’occupe ce poste actuellement', 'I currently work here')}</label>
              <Field multiline label={t('Vos missions', 'Your responsibilities')} hint={t('Une mission par ligne.', 'One responsibility per line.')} value={(item.bullets ?? []).join('\n')}
                onChange={event => change({ bullets: event.target.value.split('\n') })} />
              {help(t('Aide à la rédaction', 'Writing help'), () => change({ bullets: (item.bullets ?? []).map(language === 'en' ? improveEnglish : improveBullet) }))}
            </>}
          </Entries>
        </>
      )
    case 3:
      return (
        <>
          <h1 className="editor-title">{t('Votre formation', 'Your education')}</h1>
          <p className="editor-description">{t('Diplômes, formations et certificats, du plus récent au plus ancien.', 'Degrees, courses and certificates, most recent first.')}</p>
          <Entries items={cv.education} t={t} label={t('Ajouter une formation', 'Add education')} empty={t("Aucune formation pour l’instant.", 'No education added yet.')}
            getTitle={item => item.degree || t('Nouvelle formation', 'New education')} add={newEducation} setItems={education => update({ education })}>
            {(item, change) => <>
              {itemField(item, change, 'degree', t('Diplôme ou formation', 'Degree or course'))}
              {itemField(item, change, 'school', t('École ou université', 'School or university'))}
              {itemField(item, change, 'city', t('Ville (facultatif)', 'City (optional)'))}
              <div className="grid grid-cols-2 gap-3">
                {itemField(item, change, 'start', t('Début (facultatif)', 'Start (optional)'))}
                {itemField(item, change, 'year', t('Fin ou année d’obtention', 'End or graduation year'))}
              </div>
              {itemField(item, change, 'details', t('Mention ou précision (facultatif)', 'Honours or details (optional)'))}
            </>}
          </Entries>
          <Field multiline label={t('Certifications', 'Certifications')} hint={t('Une certification par ligne.', 'One certification per line.')} value={cv.certifications.join('\n')}
            onChange={event => update({ certifications: event.target.value.split('\n') })} />
        </>
      )
    case 4:
      return (
        <>
          <h1 className="editor-title">{t('Vos compétences', 'Your skills')}</h1>
          <p className="editor-description">{t("Ce que vous savez faire. 6 à 10 compétences, c’est l’idéal.", 'What can you do? Six to ten skills is ideal.')}</p>
          <Tags label={t('Ajouter une compétence', 'Add a skill')} placeholder={t('Ex. : Excel, Gestion de stock, Service client', 'E.g. Excel, Inventory management, Customer service')} items={cv.skills} t={t}
            onChange={skills => update({ skills })} suggestions={showSkills ? t(suggestSkills(cv.info.title), ['Organisation', 'Teamwork', 'Communication', 'Customer service', 'Excel']) : []} />
          {help(t('Suggérer des compétences', 'Suggest skills'), () => setShowSkills(!showSkills))}
        </>
      )
    case 5:
      return (
        <>
          <h1 className="editor-title">{t('Vos langues', 'Your languages')}</h1>
          <p className="editor-description">{t('Les langues nationales comptent aussi (fon, yoruba, wolof, bambara…).', 'Local languages count too, including Fon, Yoruba, Wolof and Bambara.')}</p>
          {cv.languages.map((item) => {
            const change = patch => update({ languages: cv.languages.map(row => row.id === item.id ? { ...row, ...patch } : row) })
            return <div key={item.id} className="flex items-end gap-2 [&>div]:min-w-0 [&>div]:flex-1">
              {itemField(item, change, 'lang', t('Langue', 'Language'))}
              <Field label={t('Niveau', 'Proficiency')} value={item.level} onChange={event => change({ level: event.target.value })}>
                <option value="">{t('Sélectionner', 'Select')}</option>
                {Object.entries(levels).map(([fr, en]) => <option value={fr} key={fr}>{t(fr, en)}</option>)}
              </Field>
              <button type="button" className="editor-icon mb-0.5" onClick={() => update({ languages: cv.languages.filter(row => row.id !== item.id) })}
                aria-label={t('Supprimer', 'Remove')}><X size={16} /></button>
            </div>
          })}
          <button type="button" className="btn-ghost" onClick={() => update({ languages: [...cv.languages, { ...newLanguage(), level: 'Courant' }] })}>
            {t('+ Ajouter une langue', '+ Add a language')}
          </button>
        </>
      )
    case 6: {
      const extras = [
        { key: 'certifications', title: t('Certifications', 'Certifications'), hint: t('Ex. : Permis B, certificat Excel', 'E.g. driving licence, Excel certificate') },
        { key: 'highlights', title: t('Chiffres clés', 'Key figures'), hint: t('Ex. : 20 clients accompagnés par semaine', 'E.g. Assisted 20 customers per week') },
        { key: 'projects', title: t('Projets', 'Projects'), hint: t('Ex. : Refondre le site de mon association', 'E.g. Redesigned my association’s website') },
      ]
      return (
        <>
          <h1 className="editor-title">{t('Pour aller plus loin', 'Add more to your CV')}</h1>
          <p className="editor-description">{t('Tout est facultatif. Ajoutez ce qui vous met en valeur.', 'Everything here is optional. Add what helps you stand out.')}</p>
          <details className="rounded-xl border border-slate-200 p-4">
            <summary className="cursor-pointer text-sm font-semibold">{t('Informations personnelles', 'Personal information')}</summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {infoField('nationality', t('Nationalité', 'Nationality'))}
              {infoField('driving', t('Permis de conduire', 'Driving licence'))}
            </div>
          </details>
          {extras.map(({ key, title, hint }) => (
            <details className="rounded-xl border border-slate-200 p-4" key={key}>
              <summary className="cursor-pointer text-sm font-semibold">{title}</summary>
              <div className="mt-4">
                <Field multiline label={title} placeholder={hint} value={cv[key].join('\n')} onChange={event => update({ [key]: event.target.value.split('\n') })} />
              </div>
            </details>
          ))}
          <details className="rounded-xl border border-slate-200 p-4">
            <summary className="cursor-pointer text-sm font-semibold">{t("Centres d'intérêt", 'Interests')}</summary>
            <div className="mt-4">
              <Tags label={t('Ajouter un centre d’intérêt', 'Add an interest')} placeholder={t('Ex. : Lecture, Football, Bénévolat', 'E.g. Reading, Football, Volunteering')}
                items={cv.interests} onChange={interests => update({ interests })} t={t} />
            </div>
          </details>
        </>
      )
    }
    default:
      return null
  }
}

