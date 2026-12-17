// Assistant de rédaction côté client.
// En production, brancher un LLM derrière /api/ai en remplaçant ces fonctions ;
// l'interface du wizard (améliorer / suggérer / générer) reste identique.

const WEAK_STARTERS = [
  [/^j'?ai\s+(géré|gérée|géré(e)?)/i, 'Gestion de'],
  [/^j'?ai\s+(créé|créée|créé(e)?)/i, 'Création de'],
  [/^j'?ai\s+(fait|réalisé|effectué)/i, 'Réalisation de'],
  [/^j'?ai\s+(développé)/i, 'Développement de'],
  [/^j'?ai\s+(organisé)/i, 'Organisation de'],
  [/^j'?ai\s+(supervisé)/i, 'Supervision de'],
  [/^j'?ai\s+(vendu)/i, 'Vente de'],
  [/^j'?ai\s+(aidé)/i, 'Accompagnement de'],
  [/^j'?ai\s+(travaillé)/i, 'Travail sur'],
  [/^j'?ai\s+(participé)/i, 'Participation à'],
]

export function improveBullet(raw) {
  if (!raw) return ''
  let s = raw.trim().replace(/\s+/g, ' ')
  if (!s) return ''
  for (const [re, repl] of WEAK_STARTERS) {
    if (re.test(s)) { s = s.replace(re, repl); break }
  }
  // Majuscule initiale + ponctuation terminale
  s = s.charAt(0).toUpperCase() + s.slice(1)
  if (!/[.!?]$/.test(s)) s += '.'
  // Quantifie quand un chiffre est mentionné sans unité d'impact
  return s
}

export function improveSummary(raw, jobTitle = '') {
  const base = (raw || '').trim().replace(/\s+/g, ' ')
  if (!base) return suggestSummary({ title: jobTitle })
  let s = base.charAt(0).toUpperCase() + base.slice(1)
  if (!/[.!?]$/.test(s)) s += '.'
  return s
}

const SKILL_BANK = [
  { match: /comptab|comptable|finance|audit|trésor/i, skills: ['Comptabilité générale', 'Rapprochement bancaire', 'Déclarations fiscales', 'Saisie comptable', 'Excel', 'Sage', 'Clôture mensuelle', 'Gestion de caisse'] },
  { match: /vente|commercial|commerce/i, skills: ['Négociation', 'Prospection B2B/B2C', 'Fidélisation clients', 'Objectifs & KPIs', 'CRM', 'Merchandising', 'Closing'] },
  { match: /caiss/i, skills: ['Encaissement', 'Gestion des espèces', 'Écarts de caisse', 'Accueil client', 'Étiquetage', 'Niveau de caisse'] },
  { match: /développ|développeur|logiciel|informaticien|fullstack|back.?end|front.?end/i, skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'API REST', 'Tests unitaires', 'CI/CD'] },
  { match: /infirm|infirmi|soignant|santé|clinique/i, skills: ['Soins infirmiers', 'Triage', 'Dossiers patients', 'Gestion des stocks médicaments', 'Premiers secours', 'Hygiène hospitalière'] },
  { match: /enseign|professeur|instit|lecture/i, skills: ['Préparation de cours', 'Évaluation', 'Différenciation pédagogique', 'Gestion de classe', 'Suivi des élèves'] },
  { match: /market|communication|marketing/i, skills: ['Réseaux sociaux', 'Rédaction web', 'Canva', 'Emailing', 'Analyse d’audience', 'SEO', 'Événementiel'] },
  { match: /rh|ressources humaines|recrut/i, skills: ['Recrutement', 'Onboarding', 'Paie', 'Droit du travail', 'Entretiens', 'Formation', 'SIRH'] },
  { match: /secrétar|assistan/i, skills: ['Organisation', 'Rédaction administrative', 'Accueil', 'Gestion d’agenda', 'Classement', 'Courrier', 'Word / Excel'] },
  { match: /chauffeur|conducteur/i, skills: ['Permis B', 'Entretien véhicule', 'Logistique de tournée', 'Livraison', 'Sécurité routière'] },
  { match: /mécanic|auto/i, skills: ['Diagnostic moteur', 'Entretien périodique', 'Électricité auto', 'Lecture de schémas', 'Freinage et suspension'] },
  { match: /électr|plomb|btp|chantier|génie civil/i, skills: ['Lecture de plans', 'Câblage', 'Normes de sécurité', 'Travail en équipe', 'Outillage', 'Respect des délais'] },
  { match: /cuisin|cuisine|restaur/i, skills: ['Préparation de plats', 'Hygiène HACCP', 'Gestion des stocks', 'Dressage', 'Travail en brigade'] },
  { match: /logist|magasin|stock|supply/i, skills: ['Gestion des stocks', 'Inventaire', 'Picking', 'WMS', 'Réception / expédition', 'Sécurité incendie'] },
  { match: /agri|ferme|élevage/i, skills: ['Cultures vivrières', 'Élevage', 'Gestion d’exploitation', 'Commercialisation', 'Irrigation'] },
  { match: /sécurité|gardien|agent/i, skills: ['Surveillance', 'Contrôle d’accès', 'Rondes', 'Rapports d’incident', 'Gestion de conflits'] },
]

export function suggestSkills(jobTitle = '') {
  const t = jobTitle.trim()
  if (!t) return ['Communication', 'Travail en équipe', 'Ponctualité', 'Rigueur', 'Adaptabilité']
  for (const { match, skills } of SKILL_BANK) {
    if (match.test(t)) return skills
  }
  return ['Communication', 'Travail en équipe', 'Organisation', 'Rigueur', 'Sens du service client', 'Autonomie']
}

export function suggestSummary({ title = '', years = 0, skills = [] } = {}) {
  const t = title.trim() || 'Professionnel'
  const top = skills.slice(0, 3).join(', ')
  const exp = years > 0 ? `Fort de ${years} an${years > 1 ? 's' : ''} d’expérience` : 'Profil sérieux et motivé'
  return `${t} avec ${exp}${top ? `, spécialisé en ${top}` : ''}. Habitué aux environnements exigeants, je m’engage sur la qualité, les délais et le travail en équipe. À la recherche d’une opportunité où contribuer concrètement aux résultats.`
}

export function estimateYears(experiences = []) {
  let total = 0
  for (const e of experiences) {
    const start = parseInt(e.startYear) || 0
    const end = e.current ? new Date().getFullYear() : (parseInt(e.endYear) || 0)
    if (start && end >= start) total += end - start
  }
  return total
}
