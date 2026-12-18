import { getCvFont } from '../data/cvFonts.js'

export const newExperience = () => ({ id: crypto.randomUUID(), role: '', company: '', city: '', start: '', end: '', current: false, bullets: [''] })
export const newEducation = () => ({ id: crypto.randomUUID(), degree: '', school: '', city: '', year: '' })
export const newLanguage = () => ({ id: crypto.randomUUID(), lang: '', level: 'Intermédiaire' })
export const levels = {
  Notions: 'Basic',
  'Bon niveau': 'Upper intermediate',
  Intermédiaire: 'Intermediate',
  Courant: 'Fluent',
  'Langue maternelle': 'Native',
  Débutant: 'Beginner',
}

export function loadCv(id, cvs, params, language) {
  let cached
  try { cached = JSON.parse(localStorage.getItem('moncv.draft')) } catch {}
  const existing = id ? (cached?.id === id ? cached : cvs.find(cv => cv.id === id)) : cached
  const rows = (items) => items?.map(item => ({ ...item, id: item.id ?? crypto.randomUUID() })) ?? []
  return {
    id: 'cv-' + crypto.randomUUID(), title: language === 'en' ? 'My CV' : 'Mon CV', paid: false,
    downloadsLeft: 0, createdAt: Date.now(), ...existing,
    templateId: params.get('modele') || existing?.templateId || 'emeraude',
    themeId: params.get('couleur') || existing?.themeId || 'emeraude',
    fontId: getCvFont(existing?.fontId)?.id ?? '',
    info: { firstName: '', lastName: '', title: '', birthDate: '', email: '', phone: '', city: '', country: '', linkedin: '', photo: '', summary: '', nationality: '', driving: '', ...existing?.info },
    experiences: rows(existing?.experiences).filter(item => item.role || item.company || item.start || item.city || item.end || item.current || item.bullets?.some(Boolean)),
    education: rows(existing?.education).filter(item => item.degree || item.school || item.year || item.city),
    languages: rows(existing?.languages),
    skills: existing?.skills ?? [],
    certifications: existing?.certifications ?? [],
    interests: existing?.interests ?? [],
    highlights: existing?.highlights ?? [],
    projects: existing?.projects ?? [],
  }
}

const headings = {
  'profil': 'summary', 'résumé': 'summary', 'profile': 'summary', 'summary': 'summary',
  'expérience': 'experiences', 'expériences': 'experiences', 'experience': 'experiences', 'work experience': 'experiences',
  'formation': 'education', 'formations': 'education', 'education': 'education',
  'compétences': 'skills', 'skills': 'skills', 'langues': 'languages', 'languages': 'languages',
  'certifications': 'certifications', 'centres d’intérêt': 'interests', "centres d'intérêt": 'interests',
  'loisirs': 'interests', 'interests': 'interests', 'hobbies': 'interests',
}

export function importCv(text, cv) {
  const lines = text.split(/\n|;\s*(?=[^:;]+:)/).map(line => line.trim()).filter(Boolean)
  const sections = {}
  const identity = []
  let section
  for (const line of lines) {
    const [heading, ...body] = line.split(':')
    const key = headings[heading.trim().toLowerCase()]
    if (key) section = key
    if (section) (sections[section] ??= []).push(key ? body.join(':').trim() : line)
    else identity.push(line)
  }
  const info = { ...cv.info }
  const email = text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)?.[0]
  const phone = identity.join(' ').match(/(?:\+\d{1,3}[ .-]?)?(?:\d[ .()-]?){8,14}\d/)?.[0]
  const firstLine = identity[0]?.split(/[,|]/).map(part => part.trim()) ?? []
  const name = firstLine[0]?.match(/^([\p{L}'’-]+)\s+([\p{L}'’ -]+)$/u)
  if (name) {
    info.firstName ||= name[1]
    info.lastName ||= name[2]
    info.title ||= firstLine[1] ?? ''
    info.city ||= firstLine[2] ?? ''
  }
  info.email ||= email ?? ''
  info.phone ||= phone ?? ''
  info.summary ||= sections.summary?.filter(Boolean).join('\n') ?? ''
  const items = (key) => (sections[key] ?? []).flatMap(line => line.split(/[,;•]/)).map(line => line.replace(/^[-–]\s+/, '').trim()).filter(Boolean)
  return {
    ...cv, info,
    experiences: [...cv.experiences, ...(sections.experiences ?? []).filter(Boolean).map(line => ({ ...newExperience(), role: line }))],
    education: [...cv.education, ...(sections.education ?? []).filter(Boolean).map(line => ({ ...newEducation(), degree: line }))],
    languages: [...cv.languages, ...items('languages').filter(lang => !cv.languages.some(row => row.lang === lang)).map(lang => ({ ...newLanguage(), lang, level: '' }))],
    skills: [...new Set([...cv.skills, ...items('skills')])],
    certifications: [...new Set([...cv.certifications, ...items('certifications')])],
    interests: [...new Set([...cv.interests, ...items('interests')])],
  }
}

