import React from 'react'
import { levels } from '../lib/cvDraft'
import { getTemplate, getTheme } from '../data/templates.js'
import { getCvFont } from '../data/cvFonts.js'
import * as P from './cvParts'

export default function CvRenderer({ data, templateId, themeId, watermarked = false, language = 'fr', ats = false }) {
  const t = getTemplate(ats ? 'clarte' : templateId)
  const label = (fr, en) => language === 'en' ? en : fr
  const languages = data.languages?.map(item => ({ ...item, level: language === 'en' ? levels[item.level] ?? item.level : item.level }))
  const theme = getTheme(themeId)
  const accent = theme.accent
  const soft = theme.soft
  const font = getCvFont(data.fontId)
  const highlights = (data.highlights ?? []).filter(item => item?.trim())
  const extraHighlights = t.layout === 'kpi' ? highlights.slice(3) : highlights

  const Layout = () => {
    switch (t.layout) {
      case 'sidebar-photo':
        return (
          <div className="flex h-full">
            <div className="w-[260px] p-8" style={{ background: soft }}>
              {data.info.photo && <div className="mb-6 flex justify-center"><P.Photo src={data.info.photo} size={140} /></div>}
              <P.Section title="Contact" color={accent}>
                <div className="text-[9px] text-slate-700 space-y-1">
                  {data.info.phone && <div>📞 {data.info.phone}</div>}
                  {data.info.email && <div className="break-all">✉️ {data.info.email}</div>}
                  {[data.info.city, data.info.country].some(Boolean) && <div>📍 {[data.info.city, data.info.country].filter(Boolean).join(', ')}</div>}
                  {data.info.birthDate && <div>{data.info.birthDate}</div>}
                  {data.info.linkedin && <div className="break-all">{data.info.linkedin}</div>}
                  {data.info.nationality && <div>{data.info.nationality}</div>}
                  {data.info.driving && <div>{data.info.driving}</div>}
                </div>
              </P.Section>
              {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
            <div className="flex-1 p-10 bg-white">
              <h1 className="cv-name text-4xl mb-1" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
              <div className="text-xl font-medium text-slate-600 mb-6 uppercase tracking-wider">{data.info.title}</div>
              {data.info.summary && <div className="text-[10px] text-slate-700 mb-8 italic leading-relaxed">{data.info.summary}</div>}
              <P.Section title={label("Expériences", "Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
              <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            </div>
          </div>
        )
      case 'banner':
        return (
          <div className="h-full bg-white">
            <div className="p-10 flex items-center gap-8" style={{ background: accent }}>
              <P.Photo src={data.info.photo} size={110} />
              <div className="text-white">
                <h1 className="cv-name text-4xl mb-1">{data.info.firstName} {data.info.lastName}</h1>
                <div className="text-lg opacity-90 uppercase tracking-widest">{data.info.title}</div>
                <div className="text-[9px] mt-2 opacity-80">{P.contactLine(data.info)}</div>
              </div>
            </div>
            <div className="p-10">
              {data.info.summary && <div className="text-[10px] text-slate-600 mb-6 italic">{data.info.summary}</div>}
              <P.Section title={label("Expériences", "Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
              <div className="grid grid-cols-2 gap-8">
                <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
                <div>
                  {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
                  {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
                </div>
              </div>
            </div>
          </div>
        )
      case 'education-first':
        return (
          <div className="p-12 h-full bg-white">
            <div className="flex items-center gap-6 mb-8">
              <P.Photo src={data.info.photo} size={90} />
              <div>
                <h1 className="cv-name text-3xl" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{data.info.title}</div>
                <div className="text-[9px] text-slate-500 mt-1">{P.contactLine(data.info)}</div>
              </div>
            </div>
            {data.info.summary && <div className="text-[10px] italic text-slate-600 mb-6 p-4 rounded" style={{ background: soft }}>{data.info.summary}</div>}
            <P.Section title={label("Formation & Diplômes", "Education & Qualifications")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            {data.certifications?.filter(Boolean).length > 0 && <P.Section title="Certifications" color={accent}><P.Certs items={data.certifications} /></P.Section>}
            <P.Section title={label("Stages & Expériences", "Internships & Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            <div className="grid grid-cols-2 gap-8">
              {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
          </div>
        )
      case 'executive':
        return (
          <div className="p-14 h-full bg-white">
            <div className="text-center pb-6 mb-8" style={{ borderBottom: `3px double ${accent}` }}>
              <h1 className="cv-name text-4xl tracking-wide" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
              <div className="text-sm font-semibold text-slate-600 mt-2 tracking-[0.25em] uppercase">{data.info.title}</div>
              <div className="text-[9px] text-slate-500 mt-3">{P.contactLine(data.info)}</div>
            </div>
            {data.info.summary && <div className="text-[11px] leading-relaxed text-slate-700 mb-8 text-justify">{data.info.summary}</div>}
            <P.Section title={label("Parcours Professionnel", "Professional Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            <div className="grid grid-cols-2 gap-10">
              {data.skills?.length > 0 && <P.Section title={label("Domaines d'expertise", "Areas of Expertise")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
          </div>
        )
      case 'timeline':
        return (
          <div className="p-12 h-full bg-white">
            <h1 className="cv-name text-4xl mb-1" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
            <div className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-2">{data.info.title}</div>
            <div className="text-[9px] text-slate-500 mb-8">{P.contactLine(data.info)}</div>
            {data.info.summary && <div className="text-[10px] text-slate-600 mb-6">{data.info.summary}</div>}
            <div className="cv-section mb-4" style={{ color: accent }}>{label("Parcours", "Career History")}</div>
            <div className="border-l-2 pl-5 ml-2" style={{ borderColor: accent }}>
              {data.experiences?.map((e, i) => (
                <div key={i} className="relative mb-5">
                  <span className="absolute -left-[26px] top-1 w-3 h-3 rounded-full border-2 border-white" style={{ background: accent }} />
                  <div className="text-[9px] font-bold" style={{ color: accent }}>{e.start} — {e.current ? label("Aujourd’hui", "Present") : e.end}</div>
                  <div className="font-bold text-[11px]">{e.role} · {e.company}</div>
                  <ul className="cv-bullets text-[9px] text-slate-600 mt-1">{e.bullets?.filter(Boolean).map((b, j) => <li key={j}>{b}</li>)}</ul>
                </div>
              ))}
            </div>
            <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            <div className="grid grid-cols-2 gap-8">
              {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
          </div>
        )
      case 'tech':
        return (
          <div className="flex h-full">
            <div className="w-[240px] p-8 text-white" style={{ background: accent }}>
              {data.info.photo && <div className="mb-6 flex justify-center"><P.Photo src={data.info.photo} size={110} /></div>}
              <P.Section title={label("Stack & Compétences", "Tech Stack & Skills")} color="#ffffff">
                <div className="space-y-2">{(data.skills || []).filter(Boolean).map((s, i) => <div key={i} className="text-[9px] font-semibold border-b border-white/20 pb-1">{s}</div>)}</div>
              </P.Section>
              {data.languages?.length > 0 && <div className="text-[9px] space-y-1 opacity-90">{(languages || []).filter(l => l.lang).map((l, i) => <div key={i}>{l.lang} — {l.level}</div>)}</div>}
            </div>
            <div className="flex-1 p-10 bg-white">
              <h1 className="cv-name text-3xl mb-1" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
              <div className="cv-tech-title text-sm text-slate-500 mb-2">{data.info.title}</div>
              <div className="text-[9px] text-slate-500 mb-6">{P.contactLine(data.info)}</div>
              {data.info.summary && <div className="text-[10px] text-slate-600 mb-6">{data.info.summary}</div>}
              <P.Section title={label("Expériences", "Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
              <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            </div>
          </div>
        )
      case 'care':
        return (
          <div className="p-12 h-full bg-white">
            <div className="flex justify-between items-start mb-8 p-6 rounded-xl" style={{ background: soft }}>
              <div>
                <h1 className="cv-name text-3xl" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
                <div className="text-sm font-bold text-slate-600 uppercase tracking-widest">{data.info.title}</div>
                <div className="text-[9px] text-slate-600 mt-2">{P.contactLine(data.info)}</div>
              </div>
              <P.Photo src={data.info.photo} size={80} />
            </div>
            {data.info.summary && <div className="text-[10px] text-slate-600 mb-6">{data.info.summary}</div>}
            <div className="grid grid-cols-2 gap-8 mb-4">
              <P.Section title={label("Diplômes", "Qualifications")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
              <P.Section title="Certifications" color={accent}><P.Certs items={data.certifications} /></P.Section>
            </div>
            <P.Section title={label("Expériences", "Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            <div className="grid grid-cols-2 gap-8">
              {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
          </div>
        )
      case 'kpi':
        return (
          <div className="p-12 h-full bg-white">
            <h1 className="cv-name text-4xl" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1>
            <div className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-2">{data.info.title}</div>
            <div className="text-[9px] text-slate-500 mb-6">{P.contactLine(data.info)}</div>
            {data.info.summary && <div className="text-[10px] text-slate-600 mb-6">{data.info.summary}</div>}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {(highlights.length ? highlights.slice(0, 3) : [
                (data.experiences || []).length + label(' postes', ' jobs'),
                (data.skills || []).filter(Boolean).length + label(' compétences', ' skills'),
                (data.education || []).length + label(' diplôme(s)', ' qualifications'),
              ]).map((metric, i) => (
                <div key={i} className="p-4 rounded-lg text-center" style={{ background: soft }}>
                  <p className="cv-metric text-sm font-bold" style={{ color: accent }}>{metric}</p>
                </div>
              ))}
            </div>
            <P.Section title={label("Expériences & Résultats", "Experience & Results")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
          </div>
        )
      case 'compact':
        return (
          <div className="p-8 h-full bg-white text-[9px]">
            <div className="flex justify-between items-center mb-4 pb-3 border-b-2" style={{ borderColor: accent }}>
              <div><h1 className="cv-name text-2xl" style={{ color: accent }}>{data.info.firstName} {data.info.lastName}</h1><div className="text-[10px] font-bold text-slate-600 uppercase">{data.info.title}</div></div>
              <div className="text-[8px] text-slate-500 text-right">{P.contactLine(data.info)}</div>
            </div>
            {data.info.summary && <div className="text-[9px] text-slate-600 mb-4">{data.info.summary}</div>}
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2">
                <P.Section title={label("Expériences", "Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
              </div>
              <div>
                <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
                {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
                {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
              </div>
            </div>
          </div>
        )
      case 'academic':
        return (
          <div className="p-14 h-full bg-white">
            <h1 className="cv-name text-3xl mb-1">{data.info.firstName} {data.info.lastName}</h1>
            <div className="text-sm font-semibold text-slate-600 mb-1">{data.info.title}</div>
            <div className="text-[9px] text-slate-500 mb-8 pb-4 border-b border-slate-200">{P.contactLine(data.info)}</div>
            {data.info.summary && <P.Section title={label("Présentation", "Profile")} color={accent}><div className="text-[10px] text-slate-700">{data.info.summary}</div></P.Section>}
            <P.Section title={label("Formation & Recherche", "Education & Research")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            <P.Section title={label("Expériences d’enseignement", "Teaching Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            {data.certifications?.filter(Boolean).length > 0 && <P.Section title={label("Publications & Certifications", "Publications & Certifications")} color={accent}><P.Certs items={data.certifications} /></P.Section>}
            <div className="grid grid-cols-2 gap-8">
              {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
              {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
            </div>
          </div>
        )
      case 'ats':
        return (
          <div className="space-y-5 p-12">
            <header>
              <h1 className="text-2xl font-bold">{data.info.firstName} {data.info.lastName}</h1>
              <p className="text-sm">{data.info.title}</p>
              <p>{P.contactLine(data.info)}</p>
            </header>
            {data.info.summary && <P.Section title={label('Profil', 'Profile')} color={accent}><p>{data.info.summary}</p></P.Section>}
            <P.Section title={label('Expériences professionnelles', 'Work Experience')} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
            <P.Section title={label('Formation', 'Education')} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
            {data.skills?.length > 0 && <P.Section title={label('Compétences', 'Skills')} color={accent}><p>{data.skills.join(', ')}</p></P.Section>}
            {data.languages?.length > 0 && <P.Section title={label('Langues', 'Languages')} color={accent}><P.Langs languages={languages} /></P.Section>}
            {data.certifications?.some(Boolean) && <P.Section title="Certifications" color={accent}><P.Certs items={data.certifications} /></P.Section>}
          </div>
        )
      case 'classic':
      default:
        return (
          <div className="p-12 h-full bg-white">
            <div className="text-center mb-8">
              <h1 className="cv-name text-3xl mb-1">{data.info.firstName} {data.info.lastName}</h1>
              <div className="text-sm font-bold text-slate-600 mb-2 uppercase tracking-widest">{data.info.title}</div>
              <div className="text-[9px] text-slate-500">{P.contactLine(data.info)}</div>
            </div>
            {data.info.summary && <div className="text-[10px] text-slate-700 mb-6 text-center max-w-[85%] mx-auto">{data.info.summary}</div>}
            <div className="grid grid-cols-3 gap-10">
              <div className="col-span-2">
                <P.Section title={label("Expériences professionnelles", "Work Experience")} color={accent}>{data.experiences?.map((e, i) => <P.Exp key={i} e={e} accent={accent} language={language} />)}</P.Section>
                <P.Section title={label("Formation", "Education")} color={accent}>{data.education?.map((e, i) => <P.Edu key={i} e={e} />)}</P.Section>
              </div>
              <div className="col-span-1">
                {data.skills?.length > 0 && <P.Section title={label("Compétences", "Skills")} color={accent}><P.Skills skills={data.skills} color={accent} /></P.Section>}
                {data.languages?.length > 0 && <P.Section title={label("Langues", "Languages")} color={accent}><P.Langs languages={languages} /></P.Section>}
                {data.certifications?.length > 0 && <P.Section title="Certifications" color={accent}><P.Certs items={data.certifications} /></P.Section>}
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div lang={language} data-watermark={label('APERÇU MBOKO CV', 'MBOKO CV PREVIEW')} className={`cv-page shadow-2xl mx-auto overflow-hidden ${watermarked ? 'cv-watermarked' : ''}`} style={{ '--accent': accent, '--cv-font': font?.family }}>
      <Layout />
      {(data.projects?.some(Boolean) || extraHighlights.length > 0 || data.interests?.some(Boolean) || data.certifications?.some(Boolean)) && (
        <div className="grid grid-cols-2 gap-x-6 px-10 pb-8">
          {[
            [label('Chiffres clés', 'Highlights'), extraHighlights],
            [label('Projets', 'Projects'), data.projects],
            [label('Centres d’intérêt', 'Interests'), data.interests],
            ['Certifications', ['academic', 'education-first', 'care', 'classic', 'ats'].includes(t.layout) ? [] : data.certifications],
          ].filter(([, items]) => items?.some(Boolean)).map(([title, items]) => (
            <P.Section key={title} title={title} color={accent}><P.Certs items={items} /></P.Section>
          ))}
        </div>
      )}
    </div>
  )
}
