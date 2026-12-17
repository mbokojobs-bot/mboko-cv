// 12 modèles originaux — 5 couleurs chacun.
export const COLOR_THEMES = [
  { id: 'emeraude', name: 'Émeraude', accent: '#1f6f4a', soft: '#e7f2ec', dark: '#143526' },
  { id: 'ocean', name: 'Marine', accent: '#1d4e89', soft: '#e8eff8', dark: '#16294a' },
  { id: 'bordeaux', name: 'Bordeaux', accent: '#7a2238', soft: '#f6e9ec', dark: '#3f1020' },
  { id: 'anthracite', name: 'Anthracite', accent: '#2f3640', soft: '#eceff3', dark: '#14181f' },
  { id: 'terracotta', name: 'Terracotta', accent: '#b4552d', soft: '#f9ece4', dark: '#5c2a12' },
]

export const TEMPLATES = [
  { id: 'emeraude', nameEn: "Emerald", taglineEn: "Coloured sidebar and round photo. A versatile choice.", jobEn: "All jobs", name: 'Émeraude', tagline: 'Colonne latérale colorée, photo ronde. Le plus choisi.', job: 'Tous métiers', layout: 'sidebar-photo', badge: "Le plus choisi", ats: false },
  { id: 'horizon', nameEn: "Horizon", taglineEn: "Coloured header and large photo.", jobEn: "Retail · Communications", name: 'Horizon', tagline: 'Bandeau coloré et grande photo. Commerce, communication.', job: 'Commerce · Communication', layout: 'banner', ats: false },
  { id: 'classique', nameEn: "Classic", taglineEn: "A simple, single-column layout with serif type.", jobEn: "Administration · Banking", name: 'Classique', tagline: 'Sobre, une colonne, serif. Administration, banque.', job: 'Administration · Banque', layout: 'classic', ats: true },
  { id: 'clarte', nameEn: "Clarity", taglineEn: "Easy for recruitment software (ATS) to read.", jobEn: "All jobs · ATS", name: 'Clarté', tagline: 'Ultra-lisible par les logiciels de recrutement (ATS).', job: 'Tous métiers — ATS', layout: 'ats', badge: 'Lisible ATS', ats: true },
  { id: 'premier', nameEn: "First Steps", taglineEn: "Highlights education and internships.", jobEn: "Students · Internships", name: 'Premier pas', tagline: 'Formation et stages mis en avant. Étudiants, jeunes diplômés.', job: 'Étudiants · Stages', layout: 'education-first', ats: false },
  { id: 'direction', nameEn: "Executive", taglineEn: "Understated layout with gold accents.", jobEn: "Executives · Management", name: 'Direction', tagline: 'Élégant et sobre, tons or. Cadres et managers.', job: 'Cadres · Management', layout: 'executive', ats: false },
  { id: 'parcours', nameEn: "Career Path", taglineEn: "A timeline for varied experience.", jobEn: "Varied careers", name: 'Parcours', tagline: 'Frise chronologique. Parcours riches et variés.', job: 'Parcours variés', layout: 'timeline', ats: false },
  { id: 'tech', nameEn: "Tech", taglineEn: "Highlights skills and projects.", jobEn: "Technology · Digital", name: 'Tech', tagline: 'Compétences et projets en avant. Informatique, digital.', job: 'Informatique · Digital', layout: 'tech', ats: false },
  { id: 'soin', nameEn: "Care", taglineEn: "Highlights qualifications and certifications.", jobEn: "Healthcare · Social care", name: 'Soin', tagline: 'Diplômes et certifications en avant. Santé, social.', job: 'Santé · Social', layout: 'care', ats: false },
  { id: 'resultats', nameEn: "Results", taglineEn: "Highlights key figures.", jobEn: "Sales · Retail", name: 'Résultats', tagline: "Chiffres clés en encadrés. Profils commerciaux.", job: 'Commercial · Vente', layout: 'kpi', ats: false },
  { id: 'compact', nameEn: "Compact", taglineEn: "A dense one-page layout for extensive experience.", jobEn: "Senior roles", name: 'Compact', tagline: 'Une page dense pour beaucoup d’expérience.', job: 'Profils seniors', layout: 'compact', ats: true },
  { id: 'savoir', nameEn: "Knowledge", taglineEn: "Designed for teaching, research and publications.", jobEn: "Teaching · Research", name: 'Savoir', tagline: 'Enseignement, recherche, publications.', job: 'Enseignement · Recherche', layout: 'academic', ats: false },
]

export const getTemplate = (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0]
export const getTheme = (id) => COLOR_THEMES.find((c) => c.id === id) || COLOR_THEMES[0]
