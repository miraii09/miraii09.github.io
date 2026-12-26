// Everything here comes from AlmiaNour_CV.pdf. Text that changes with the
// language is written { fr, en }. The English is a translation of the CV.

export const profile = {
  name: 'Almia Nour',
  email: 'razen.almia09@gmail.com',
  github: 'https://github.com/miraii09',
  githubUser: 'miraii09',
  linkedin: 'https://www.linkedin.com/in/nour-almia-14766a342',
  city: { fr: 'Bizerte, Tunisie', en: 'Bizerte, Tunisia' },
  headline: {
    fr: 'Étudiante en Licence Nationale en Business Computing',
    en: "National bachelor's student in Business Computing",
  },
  pfe: {
    short: { fr: 'Recherche un stage PFE de 4 à 6 mois · dès février 2027', en: 'Seeking a 4 to 6-month PFE internship · from February 2027' },
    long: {
      fr: 'Je recherche un stage de fin d’études (PFE) de 4 à 6 mois, disponible à partir de février 2027.',
      en: 'I am looking for a final-year internship (PFE) of 4 to 6 months, available from February 2027.',
    },
  },
  summary: {
    fr: "Étudiante en 3e année de Licence Nationale en Business Computing, parcours Business Information Systems, à l’ISG Tunis, classée 7ᵉ de la promotion à l’issue de la 2ᵉ année. Profil polyvalent en systèmes d’information, avec des compétences en développement logiciel et web, bases de données, sécurité informatique et gestion de projets. Rigoureuse, adaptable, autonome et dotée d’un bon esprit d’équipe, avec une première expérience en environnement industriel.",
    en: 'Third-year student in the National Bachelor in Business Computing, Business Information Systems track, at ISG Tunis, 7th among my university cohort at the end of the second year. A versatile information systems profile, with skills in software and web development, databases, IT security and project management. Rigorous, adaptable, autonomous and a good team player, with first experience in an industrial environment.',
  },
  facts: [
    { k: { fr: 'Université', en: 'Uni' }, v: { fr: 'ISG Tunis, Université de Tunis', en: 'ISG Tunis, University of Tunis' } },
    { k: { fr: 'Parcours', en: 'Track' }, v: { fr: 'Business Information Systems, 3e année', en: 'Business Information Systems, 3rd year' } },
    { k: { fr: 'Classement', en: 'Ranking' }, v: { fr: '7ᵉ de la promotion en 2ᵉ année', en: 'Placed among the Top 10 students in my cohort in 2nd year' } },
    { k: { fr: 'Ville', en: 'City' }, v: { fr: 'Bizerte, Tunisie', en: 'Bizerte, Tunisia' } },
  ],
}

export const experience = [
  {
    title: { fr: 'Opératrice polyvalente', en: 'Multi-skilled operator' },
    place: 'TTE International (Groupe OneTech), Bizerte',
    date: '06/2026 – 09/2026',
    points: {
      fr: [
        'Insertion des fils selon un plan défini, identification des composants du câblage, habillage et travail sur maquette.',
        'Tests et détection de défauts à l’aide d’équipements et de logiciels de test ; identification d’anomalies par analyse.',
        'Travail au sein de différentes équipes et sur différents projets de production.',
      ],
      en: [
        'Inserting wires to a defined plan, identifying wiring components, finishing and work on the assembly board.',
        'Testing and detecting defects with test equipment and software; identifying anomalies through analysis.',
        'Working in different teams and on different production projects.',
      ],
    },
  },
  {
    title: { fr: 'Caissière / employée commerciale', en: 'Cashier / sales assistant' },
    place: 'Monoprix, Bizerte',
    date: '07/2025 – 09/2025',
    points: {
      fr: ['Gestion autonome des opérations de caisse, contrôle des paiements et rapprochement de fin de service avec les données du système.'],
      en: ['Ran till operations on my own, checked payments and reconciled each shift with the system data.'],
    },
  },
]

export const education = [
  {
    title: { fr: 'Licence Nationale en Business Computing – parcours Business Information Systems', en: 'National Bachelor in Business Computing – Business Information Systems track' },
    place: { fr: 'ISG Tunis, Université de Tunis – diplôme prévu en 2027', en: 'ISG Tunis, University of Tunis – graduating in 2027' },
    date: '2024 – 2027',
  },
  {
    title: { fr: 'Baccalauréat Économie et Gestion – Mention Très Bien', en: 'Baccalaureate in Economics and Management – highest honours' },
    place: { fr: 'Lycée Jeunes Filles de Bizerte', en: 'Lycée Jeunes Filles de Bizerte' },
    date: '2023 – 2024',
  },
]

export const training = {
  title: 'Introduction to Agents and Google Agents Ecosystem & Enterprise Agents',
  text: {
    fr: 'Fondements des agents IA, écosystème d’outils Google et agents d’entreprise (Google Cloud Skills Boost).',
    en: 'Foundations of AI agents, the Google tools ecosystem and enterprise agents (Google Cloud Skills Boost).',
  },
  date: '11/2026',
}

export const languages = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'langue maternelle', en: 'native' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'C1', en: 'C1' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'B2', en: 'B2' } },
]

export const club = {
  fr: 'Participation aux activités du club de cybersécurité SecuriNets de l’ISG Tunis.',
  en: 'Taking part in the activities of SecuriNets, the cybersecurity club of ISG Tunis.',
}

// "Compétences techniques" of the CV, group by group.
export const cvSkills = [
  { group: { fr: 'Développement', en: 'Development' }, items: ['Java', 'JavaFX', 'JDBC', 'Java EE', 'Python', 'C#', '.NET', 'PHP', 'JavaScript', 'React', 'Node.js', 'HTML/CSS', 'Django', 'REST API', 'FastAPI', 'GraphQL'] },
  { group: { fr: 'Bases de données', en: 'Databases' }, items: ['SQL', 'Oracle', 'MySQL', 'PostgreSQL'] },
  { group: { fr: 'Data & BI', en: 'Data & BI' }, items: ['pandas', 'Streamlit', 'Power BI'] },
  { group: { fr: 'Outils & DevOps', en: 'Tools & DevOps' }, items: ['Git', 'Docker', 'Linux'] },
  { group: { fr: 'SI & gestion', en: 'IS & management' }, items: ['ERP (Odoo)', 'Scrum/Agile', 'BPM', { fr: 'Comptabilité & gestion financière', en: 'Accounting & financial management' }] },
]
