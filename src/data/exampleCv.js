const shared = {
  firstName: 'Aïcha',
  lastName: 'Njoya',
  city: 'Douala',
  email: 'aicha.njoya@example.com',
  photo: '/img/accueil-aicha-480.webp',
}

const roles = [
  {
    company: 'Atelier Mboa',
    start: '2023',
    current: true,
    role: ['Cheffe de projet', 'Project Manager'],
    bullets: [
      ['Piloter le lancement d’un portail client avec les équipes produit, design et développement.', 'Led the launch of a customer portal with product, design and engineering teams.'],
      ['Planifier les livraisons et animer les réunions de suivi avec huit partenaires.', 'Planned releases and ran progress reviews with eight partners.'],
      ['Mettre en place un tableau de bord qui a réduit de 25 % les retards de livraison.', 'Built a dashboard that cut delivery delays by 25%.'],
      ['Former les équipes commerciales à l’utilisation des nouveaux outils.', 'Trained sales teams to use the new tools.'],
    ],
  },
  {
    company: 'Studio Wouri',
    start: '2020',
    end: '2023',
    role: ['Coordinatrice de projets', 'Project Coordinator'],
    bullets: [
      ['Coordonner cinq projets par an, du recueil des besoins à la mise en service.', 'Coordinated five projects a year, from requirements gathering to launch.'],
      ['Suivre les budgets, les calendriers et les engagements fournisseurs.', 'Tracked budgets, schedules and supplier commitments.'],
      ['Organiser des tests utilisateurs et traduire les retours en améliorations concrètes.', 'Organized user tests and turned feedback into product improvements.'],
      ['Préparer les comptes rendus et supports de décision pour les comités de projet.', 'Prepared progress reports and decision briefs for project committees.'],
    ],
  },
  {
    company: 'Nimba Services',
    start: '2018',
    end: '2020',
    role: ['Chargée des opérations', 'Operations Associate'],
    bullets: [
      ['Centraliser les demandes de trois équipes et suivre leur résolution.', 'Centralized requests from three teams and tracked their resolution.'],
      ['Documenter les procédures et créer un guide d’accueil pour les nouvelles recrues.', 'Documented procedures and created an onboarding guide for new hires.'],
      ['Analyser les délais de réponse et présenter les résultats chaque mois.', 'Analyzed response times and presented the results monthly.'],
    ],
  },
  {
    company: 'Collectif Sawa',
    start: '2017',
    end: '2018',
    role: ['Assistante de projet', 'Project Assistant'],
    bullets: [
      ['Préparer les ateliers et consolider les retours des participants.', 'Prepared workshops and consolidated feedback from participants.'],
      ['Tenir le calendrier des activités et actualiser la documentation de projet.', 'Maintained the activity calendar and kept project documentation up to date.'],
    ],
  },
]

export function exampleCv(language) {
  const pick = ([fr, en]) => language === 'en' ? en : fr
  return {
    info: {
      ...shared,
      country: pick(['Cameroun', 'Cameroon']),
      title: pick(['Cheffe de projet digital', 'Digital Project Manager']),
      summary: pick([
        'Je coordonne des projets numériques du cadrage à la mise en ligne. J’accompagne les équipes dans la planification, le suivi des livrables et la mesure des résultats.',
        'I coordinate digital projects from discovery to launch. I help teams plan their work, track deliverables and measure results.',
      ]),
    },
    experiences: roles.map(({ role, bullets, ...entry }) => ({ ...entry, role: pick(role), bullets: bullets.map(pick) })),
    education: [
      { degree: pick(['Master en gestion de projet', 'Master’s in Project Management']), school: 'Université de Douala', year: '2018' },
      { degree: pick(['Licence en management', 'Bachelor’s in Management']), school: 'Université de Douala', year: '2016' },
    ],
    skills: [
      pick(['Planification', 'Planning']),
      pick(['Suivi budgétaire', 'Budget tracking']),
      'Scrum',
      pick(['Tests utilisateurs', 'User testing']),
      pick(['Analyse de données', 'Data analysis']),
      pick(['Gestion des risques', 'Risk management']),
    ],
    languages: [
      { lang: pick(['Français', 'French']), level: 'Langue maternelle' },
      { lang: pick(['Anglais', 'English']), level: 'Courant' },
    ],
    certifications: ['Professional Scrum Master I', 'Google Project Management'],
    projects: [pick(['Refonte du parcours d’inscription au portail client', 'Redesign of the customer portal registration flow'])],
    highlights: [pick(['25 % de retards de livraison en moins', '25% fewer delivery delays'])],
  }
}
