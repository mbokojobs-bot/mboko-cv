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

const profiles = {
  horizon: {
    name: ['Maëlle', 'Fotso'],
    title: ['Chargée de communication', 'Communications Officer'],
    summary: ['Je conçois des campagnes locales et suis leurs résultats, du brief créatif au bilan de diffusion.', 'I plan local campaigns and track their results from the creative brief through to reporting.'],
    experience: [
      ['2023', '', 'Studio Wouri', ['Chargée de communication', 'Communications Officer'], [
        ['Lancer une campagne pour trois boutiques et augmenter de 18 % les visites en magasin.', 'Launched a campaign for three shops and increased foot traffic by 18%.'],
        ['Coordonner les prestataires photo, vidéo et impression dans le respect du budget.', 'Coordinated photography, video and print suppliers within budget.'],
      ]],
      ['2020', '2023', 'Kora Média', ['Assistante éditoriale', 'Editorial Assistant'], [
        ['Préparer le calendrier éditorial et rédiger deux newsletters par mois.', 'Managed the editorial calendar and wrote two newsletters a month.'],
      ]],
    ],
    education: ['Licence en communication', 'Bachelor’s in Communications'],
    skills: [['Rédaction web', 'Web Copywriting'], ['Analyse d’audience', 'Audience Analysis'], ['Coordination d’événements', 'Event Coordination']],
  },
  classique: {
    name: ['Nadia', 'Biloa'],
    title: ['Assistante comptable', 'Accounting Assistant'],
    summary: ['Je contrôle les pièces comptables, suis les écritures fournisseurs et prépare les dossiers de clôture mensuelle.', 'I review accounting records, track accounts payable and prepare month-end files.'],
    experience: [
      ['2022', '', 'Cabinet Rivage', ['Assistante comptable', 'Accounting Assistant'], [
        ['Contrôler et saisir environ 180 factures fournisseurs par mois.', 'Reviewed and entered roughly 180 supplier invoices a month.'],
        ['Rapprocher trois comptes bancaires et documenter les écarts avant clôture.', 'Reconciled three bank accounts and documented discrepancies before month-end.'],
      ]],
      ['2019', '2022', 'Nimba Services', ['Aide-comptable', 'Accounts Clerk'], [
        ['Relancer les impayés et tenir à jour les échéanciers clients.', 'Followed up on overdue invoices and maintained customer payment schedules.'],
      ]],
    ],
    education: ['BTS comptabilité et gestion', 'Diploma in Accounting and Management'],
    skills: [['Rapprochement bancaire', 'Bank Reconciliation'], ['Comptes fournisseurs', 'Accounts Payable'], ['Excel', 'Excel']],
  },
  clarte: {
    name: ['Samuel', 'Mballa'],
    title: ['Coordinateur logistique', 'Logistics Coordinator'],
    summary: ['Quatre ans d’expérience dans le suivi des stocks, la coordination du transport et la préparation des inventaires.', 'Four years of experience in stock control, transport coordination and inventory counts.'],
    experience: [
      ['2023', '', 'Entrepôts du Littoral', ['Coordinateur logistique', 'Logistics Coordinator'], [
        ['Planifier les expéditions de deux dépôts avec les transporteurs et le service client.', 'Scheduled shipments from two warehouses with carriers and customer service.'],
        ['Ramener le taux d’erreur de préparation de 4 % à 1,5 % avec une procédure de contrôle.', 'Reduced picking errors from 4% to 1.5% by introducing a verification process.'],
      ]],
      ['2021', '2023', 'Marchés Sawa', ['Agent de stock', 'Inventory Clerk'], [
        ['Organiser les inventaires tournants et enquêter sur les écarts de stock.', 'Organized cycle counts and investigated stock discrepancies.'],
      ]],
    ],
    education: ['Licence professionnelle en logistique', 'Bachelor’s in Logistics'],
    skills: [['Gestion des stocks', 'Inventory Management'], ['Planification du transport', 'Transport Planning'], ['Inventaires', 'Cycle Counting']],
  },
  premier: {
    name: ['Léa', 'Tchana'],
    title: ['Analyste de données junior', 'Junior Data Analyst'],
    summary: ['Jeune diplômée en statistiques appliquées, je transforme des données d’enquête en tableaux de bord compréhensibles.', 'Recent applied statistics graduate interested in turning survey data into clear dashboards.'],
    experience: [
      ['2025', '2025', 'Observatoire du Wouri', ['Stagiaire en analyse de données', 'Data Analysis Intern'], [
        ['Nettoyer 2 400 réponses d’enquête et documenter les valeurs manquantes.', 'Cleaned 2,400 survey responses and documented missing values.'],
        ['Créer un tableau de bord Power BI pour suivre la collecte par quartier.', 'Built a Power BI dashboard to track survey collection by district.'],
      ]],
      ['2024', '2025', 'Association Campus Ouvert', ['Bénévole', 'Volunteer'], [
        ['Centraliser les inscriptions et produire un bilan de participation après chaque atelier.', 'Consolidated registrations and reported attendance after each workshop.'],
      ]],
    ],
    education: ['Licence en statistiques appliquées', 'Bachelor’s in Applied Statistics'],
    year: '2025',
    skills: [['SQL', 'SQL'], ['Power BI', 'Power BI'], ['Nettoyage de données', 'Data Cleaning']],
    projects: [['Étude des temps de trajet à partir d’un jeu de données ouvert', 'Travel-time study using an open dataset']],
  },
  direction: {
    name: ['Marc', 'Essomba'],
    title: ['Directeur des opérations', 'Director of Operations'],
    summary: ['Je pilote des équipes multisites et structure les opérations pour maintenir les délais et la qualité pendant les phases de croissance.', 'I lead multi-site teams and structure operations to maintain delivery times and quality during growth.'],
    experience: [
      ['2021', '', 'Groupe Cap Wouri', ['Directeur des opérations', 'Director of Operations'], [
        ['Encadrer 65 collaborateurs répartis sur quatre sites.', 'Managed 65 employees across four sites.'],
        ['Réorganiser l’approvisionnement et réduire les coûts d’exploitation de 12 % sur un an.', 'Restructured procurement and reduced operating costs by 12% in one year.'],
      ]],
      ['2016', '2021', 'Transit Littoral', ['Responsable d’exploitation', 'Operations Manager'], [
        ['Ouvrir deux agences et établir leurs procédures de suivi budgétaire et qualité.', 'Opened two offices and set up budget and quality procedures.'],
      ]],
    ],
    education: ['Master en management des opérations', 'Master’s in Operations Management'],
    year: '2015',
    skills: [['Pilotage budgétaire', 'Budget Management'], ['Gestion multisite', 'Multi-Site Management'], ['Conduite du changement', 'Change Management']],
  },
  parcours: {
    name: ['Joël', 'Moukouri'],
    title: ['Responsable de programme associatif', 'Nonprofit Programme Manager'],
    summary: ['Mon parcours dans l’animation et la coordination de terrain me permet de concevoir des programmes qui répondent aux besoins locaux.', 'My background in facilitation and field coordination helps me design programmes around local needs.'],
    experience: [
      ['2023', '', 'Collectif Sawa', ['Responsable de programme', 'Programme Manager'], [
        ['Piloter un programme de formation qui accompagne 120 jeunes par an.', 'Led a training programme that supports 120 young people a year.'],
      ]],
      ['2020', '2023', 'Passerelles du Littoral', ['Coordinateur terrain', 'Field Coordinator'], [
        ['Mettre en place des ateliers dans six quartiers avec les associations partenaires.', 'Set up workshops in six neighbourhoods with local partner organizations.'],
      ]],
      ['2017', '2020', 'Maison des jeunes Wouri', ['Animateur socioculturel', 'Community Activity Coordinator'], [
        ['Animer des ateliers hebdomadaires et former les nouveaux bénévoles.', 'Ran weekly workshops and trained new volunteers.'],
      ]],
    ],
    education: ['Licence en sciences sociales', 'Bachelor’s in Social Sciences'],
    year: '2017',
    skills: [['Suivi de programme', 'Programme Monitoring'], ['Animation de groupe', 'Group Facilitation'], ['Relations partenaires', 'Partner Relations']],
  },
  tech: {
    name: ['Mélissa', 'Kengne'],
    title: ['Développeuse front-end', 'Front-End Developer'],
    summary: ['Je développe des interfaces React accessibles et j’améliore les performances sur mobile, notamment pour les connexions lentes.', 'I build accessible React interfaces and improve mobile performance, including on slow connections.'],
    experience: [
      ['2023', '', 'Atelier Mboa', ['Développeuse React', 'React Developer'], [
        ['Réduire le poids du parcours d’inscription de 35 % en scindant le chargement des modules.', 'Reduced the sign-up bundle size by 35% through code splitting.'],
        ['Créer une bibliothèque de composants et couvrir les parcours critiques avec des tests Playwright.', 'Built a component library and covered critical flows with Playwright tests.'],
      ]],
      ['2020', '2023', 'Pixel Wouri', ['Intégratrice web', 'Web Developer'], [
        ['Corriger les problèmes de navigation au clavier sur un portail de réservation.', 'Resolved keyboard navigation issues in a booking portal.'],
      ]],
    ],
    education: ['Licence en génie logiciel', 'Bachelor’s in Software Engineering'],
    skills: [['React', 'React'], ['TypeScript', 'TypeScript'], ['Playwright', 'Playwright'], ['Accessibilité web', 'Web Accessibility']],
    projects: [['Carnet hors ligne de suivi des livraisons développé avec une PWA', 'Offline delivery tracker built as a progressive web app']],
  },
  soin: {
    name: ['Grâce', 'Ndom'],
    title: ['Infirmière diplômée d’État', 'Registered Nurse'],
    summary: ['J’assure des soins en médecine générale et accompagne les patients et leurs proches dans le suivi du traitement.', 'I provide care in general medicine and help patients and families manage treatment plans.'],
    experience: [
      ['2022', '', 'Clinique du Rivage', ['Infirmière en médecine générale', 'General Medicine Nurse'], [
        ['Réaliser les soins prescrits et transmettre les observations à l’équipe médicale.', 'Delivered prescribed care and handed over observations to the medical team.'],
        ['Accompagner les patients et leurs proches dans la préparation du retour à domicile.', 'Helped patients and their families prepare for discharge.'],
      ]],
      ['2019', '2022', 'Centre de santé Sawa', ['Infirmière polyvalente', 'General Practice Nurse'], [
        ['Participer au triage et tenir à jour les dossiers de suivi des patients.', 'Supported triage and kept patient records up to date.'],
      ]],
    ],
    education: ['Diplôme d’État en soins infirmiers', 'State Diploma in Nursing'],
    school: 'Institut de formation en santé du Littoral',
    skills: [['Triage', 'Triage'], ['Soins de plaies', 'Wound Care'], ['Éducation thérapeutique', 'Patient Education']],
    certifications: [['Gestes et soins d’urgence', 'Emergency Care and First Aid'], ['Prévention des infections associées aux soins', 'Healthcare-Associated Infection Prevention']],
  },
  resultats: {
    name: ['Olivier', 'Fopa'],
    title: ['Responsable commercial', 'Sales Manager'],
    summary: ['Je développe des portefeuilles B2B et j’aide les équipes de vente à convertir leurs opportunités en contrats durables.', 'I grow B2B accounts and help sales teams turn opportunities into lasting contracts.'],
    experience: [
      ['2022', '', 'Kora Distribution', ['Responsable commercial', 'Sales Manager'], [
        ['Augmenter le chiffre d’affaires régional de 24 % en douze mois.', 'Increased regional revenue by 24% in twelve months.'],
        ['Encadrer une équipe de six commerciaux et mettre en place une revue hebdomadaire du pipeline.', 'Led six sales representatives and introduced weekly pipeline reviews.'],
      ]],
      ['2018', '2022', 'Nimba Services', ['Chargé de comptes B2B', 'B2B Account Manager'], [
        ['Négocier 14 contrats annuels avec des distributeurs régionaux.', 'Negotiated 14 annual contracts with regional distributors.'],
      ]],
    ],
    education: ['Licence en commerce et vente', 'Bachelor’s in Sales and Business'],
    skills: [['Négociation B2B', 'B2B Negotiation'], ['Prévisions de ventes', 'Sales Forecasting'], ['Gestion CRM', 'CRM Management']],
    highlights: [['+24 % de chiffre d’affaires', '+24% revenue growth'], ['14 contrats signés', '14 contracts signed'], ['6 commerciaux encadrés', '6 direct reports']],
  },
  compact: {
    name: ['Carole', 'Nyamsi'],
    title: ['Responsable des achats', 'Procurement Manager'],
    summary: ['Je structure les appels d’offres et le suivi des fournisseurs pour sécuriser les achats sur plusieurs sites.', 'I manage tendering and supplier performance to keep procurement reliable across multiple sites.'],
    experience: [
      ['2021', '', 'Groupe Cap Wouri', ['Responsable des achats', 'Procurement Manager'], [
        ['Renégocier 32 contrats-cadres et réduire de 9 % les coûts de prestation.', 'Renegotiated 32 framework agreements and cut service costs by 9%.'],
      ]],
      ['2018', '2021', 'Kora Distribution', ['Acheteuse senior', 'Senior Buyer'], [
        ['Mettre en place une grille d’évaluation pour 70 fournisseurs.', 'Introduced a scorecard for 70 suppliers.'],
      ]],
      ['2015', '2018', 'Transit Littoral', ['Acheteuse', 'Buyer'], [
        ['Conduire les consultations pour les achats de transport et de manutention.', 'Ran tenders for transport and handling services.'],
      ]],
      ['2012', '2015', 'Nimba Services', ['Assistante achats', 'Procurement Assistant'], [
        ['Suivre les commandes, les délais de livraison et les litiges.', 'Tracked purchase orders, delivery dates and disputes.'],
      ]],
    ],
    education: ['Master en achats et logistique', 'Master’s in Procurement and Logistics'],
    year: '2012',
    skills: [['Appels d’offres', 'Tendering'], ['Gestion des contrats', 'Contract Management'], ['Audit fournisseurs', 'Supplier Audits']],
  },
  savoir: {
    name: ['David', 'Ngoa'],
    title: ['Enseignant-chercheur en géographie', 'Lecturer and Researcher in Geography'],
    summary: ['Mes travaux portent sur la mobilité urbaine et l’accès aux services. J’enseigne les méthodes d’enquête et la cartographie.', 'My research focuses on urban mobility and access to services. I teach survey methods and mapping.'],
    experience: [
      ['2022', '', 'Institut des études urbaines', ['Enseignant en géographie', 'Geography Lecturer'], [
        ['Dispenser des cours de cartographie et encadrer six mémoires de licence.', 'Taught mapping courses and supervised six undergraduate dissertations.'],
        ['Coordonner une enquête sur les trajets domicile-travail dans trois communes.', 'Coordinated a commuting survey across three municipalities.'],
      ]],
      ['2018', '2022', 'Laboratoire Territoires et Mobilités', ['Doctorant et chargé de travaux dirigés', 'Doctoral Researcher and Teaching Assistant'], [
        ['Concevoir un protocole d’enquête et analyser plus de 500 questionnaires.', 'Designed a survey protocol and analysed more than 500 questionnaires.'],
      ]],
    ],
    education: ['Doctorat en géographie', 'PhD in Geography'],
    year: '2022',
    skills: [['QGIS', 'QGIS'], ['Enquête de terrain', 'Field Research'], ['Analyse spatiale', 'Spatial Analysis']],
    certifications: [['Mobilité quotidienne et accès aux services — communication scientifique, 2024', 'Daily mobility and access to services — conference presentation, 2024']],
  },
}

export function exampleCv(language, templateId) {
  const pick = ([fr, en]) => language === 'en' ? en : fr
  const profile = Object.hasOwn(profiles, templateId) ? profiles[templateId] : null
  const cv = {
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
  if (!profile) return cv

  const [firstName, lastName] = profile.name
  return {
    info: {
      firstName, lastName, city: shared.city, country: cv.info.country,
      email: `${firstName}.${lastName}`.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase() + '@example.com',
      title: pick(profile.title),
      summary: pick(profile.summary),
    },
    experiences: profile.experience.map(([start, end, company, role, bullets]) => ({
      start, end, company, current: !end, role: pick(role), bullets: bullets.map(pick),
    })),
    education: [{ degree: pick(profile.education), school: profile.school ?? 'Université de Douala', year: profile.year ?? '2019' }],
    skills: profile.skills.map(pick),
    languages: cv.languages,
    certifications: profile.certifications?.map(pick),
    projects: profile.projects?.map(pick),
    highlights: profile.highlights?.map(pick),
  }
}
