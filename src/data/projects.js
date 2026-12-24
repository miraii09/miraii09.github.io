// The 8 academic projects of the CV ("Projets académiques"), in CV order.
// media: files in public/media. repo: links you gave. Empty = hidden.
// tools: the "Outils" line of the CV, spelled as in the Lab.

export const projects = [
  {
    id: 'tunichain',
    name: 'TuniChain-Sovereign',
    title: { fr: "Agent IA d'allocation d'eau pour coopératives agricoles", en: 'AI water-allocation agent for farming cooperatives' },
    team: { fr: 'Projet de groupe, 5 personnes', en: 'Group project, 5 people' },
    date: '12/2026',
    video: 'tunichain', poster: 'tunichain',
    repo: 'https://github.com/miraii09/TuniChain-Sovereign',
    points: {
      fr: [
        "Développement d'un agent IA à états avec LangGraph (workflow en 8 étapes) qui transforme une demande d'eau en darija tunisien en décision d'allocation validée.",
        "Intégration d'un LLM (Groq) pour comprendre la demande, et d'outils MCP pour imposer les quotas régionaux, avec une boucle de correction automatique en cas de dépassement.",
        "Connexion de l'agent à la détection d'anomalies (Isolation Forest, Z-score), à une API Django REST et à un registre Solidity sur blockchain locale.",
      ],
      en: [
        'Built a stateful AI agent with LangGraph (an 8-step workflow) that turns a water request written in Tunisian darija into a validated allocation decision.',
        'Integrated an LLM (Groq) to understand the request, and MCP tools to enforce regional quotas, with an automatic correction loop when a quota is exceeded.',
        'Connected the agent to anomaly detection (Isolation Forest, Z-score), a Django REST API and a Solidity registry on a local blockchain.',
      ],
    },
    tools: ['Python', 'LangGraph', 'MCP', 'Django REST Framework', 'PostgreSQL', 'Solidity', 'Docker', 'Git'],
  },
  {
    id: 'agents',
    name: { fr: 'Système multi-agent', en: 'Multi-agent system' },
    title: { fr: 'Tableau de bord multi-agent de suivi de production industrielle', en: 'Multi-agent dashboard for industrial production monitoring' },
    team: { fr: 'Projet de groupe, 4 personnes', en: 'Group project, 4 people' },
    date: '05/2026',
    image: 'multiagent',
    repo: 'https://github.com/miraii09/Systeme-Multi-Agent',
    points: {
      fr: [
        'Développement de l’interface Streamlit à 5 onglets : pilotage des scénarios, injection de pannes, journal d’exécution, visualisation des KPIs et du rapport JSON, historique des logs, masquage des données sensibles.',
        'Implémentation du cache de mémoïsation et du scénario 2 (API simulée, injection de pannes, repli automatique) ; travail en équipe sur l’architecture Planner → Executor → Critic et les tests.',
      ],
      en: [
        'Built the 5-tab Streamlit interface: scenario control, fault injection, execution log, KPI and JSON report views, log history, masking of sensitive data.',
        'Implemented the memoization cache and scenario 2 (simulated API, fault injection, automatic fallback); worked with the team on the Planner → Executor → Critic architecture and the tests.',
      ],
    },
    tools: ['Python', 'Streamlit', 'pandas'],
  },
  {
    id: 'agenda',
    name: 'Agenda JavaFX',
    title: { fr: 'Application de bureau de gestion d’agenda personnel', en: 'Desktop personal calendar application' },
    team: { fr: 'Projet individuel', en: 'Solo project' },
    date: '05/2026',
    repo: 'https://github.com/miraii09/Agenda-JavaFX-Oracle',
    points: {
      fr: [
        'Développement d’une application JavaFX d’agenda : liste d’événements avec recherche et filtres, calendrier mensuel avec code couleur par priorité, rappels du jour au démarrage.',
        'Persistance sur Oracle via JDBC (requêtes préparées, CRUD complet), architecture en couches et formulaire avec validation des champs.',
      ],
      en: [
        'Built a JavaFX calendar app: event list with search and filters, a monthly calendar colour-coded by priority, and the day’s reminders at start-up.',
        'Storage in Oracle through JDBC (prepared statements, full CRUD), a layered architecture and a form with field validation.',
      ],
    },
    tools: ['Java', 'JavaFX', 'JDBC', 'Oracle'],
  },
  {
    id: 'audit',
    name: { fr: 'Audit de sécurité réseau', en: 'Network security audit' },
    title: { fr: 'Audit de sécurité réseau en environnement virtualisé', en: 'Network security audit in a virtual lab' },
    team: { fr: 'Projet individuel', en: 'Solo project' },
    date: '03/2026',
    points: {
      fr: ['Audit de sécurité réseau sur 3 machines virtuelles : capture FTP/SSH (Wireshark), scan de ports et de vulnérabilités (Nmap), test de mots de passe (John the Ripper).'],
      en: ['Network security audit on 3 virtual machines: FTP/SSH capture (Wireshark), port and vulnerability scanning (Nmap), password testing (John the Ripper).'],
    },
    tools: ['Kali Linux', 'Wireshark', 'Nmap', 'John the Ripper'],
  },
  {
    id: 'tunimarket',
    name: 'TuniMarket',
    title: { fr: 'Mini-projet BI : entrepôt de données et tableau de bord', en: 'BI mini-project: data warehouse and dashboard' },
    team: { fr: 'Projet individuel', en: 'Solo project' },
    date: '12/2026',
    video: 'tunimarket', poster: 'tunimarket',
    points: {
      fr: [
        "Conception d'un entrepôt de données (modèle en étoile) pour l'analyse des ventes de TuniMarket.",
        "Extraction et transformation des données avec Power Query ; création de mesures en DAX.",
        "Réalisation d'un tableau de bord Power BI.",
      ],
      en: [
        'Designed a data warehouse (star schema) to analyse TuniMarket sales.',
        'Extracted and transformed the data with Power Query; wrote DAX measures.',
        'Built a Power BI dashboard.',
      ],
    },
    tools: ['Power BI', 'Power Query', 'DAX', 'SQL'],
  },
  {
    id: 'graphql',
    name: { fr: 'API GraphQL · N+1', en: 'GraphQL API · N+1' },
    title: { fr: 'API GraphQL fédérée et optimisation du problème N+1', en: 'Federated GraphQL API and N+1 optimisation' },
    team: { fr: 'Projet de groupe, 4 personnes', en: 'Group project, 4 people' },
    date: '12/2026',
    video: 'graphql', poster: 'graphql',
    repo: 'https://github.com/miraii09/enterprise-graph-api',
    points: {
      fr: [
        "Développement d'une API GraphQL de gestion d'événements et de billetterie avec Django et Strawberry.",
        'Résolution du problème de requêtes N+1 avec DataLoader (regroupement des requêtes).',
      ],
      en: [
        'Built a GraphQL API for events and ticketing with Django and Strawberry.',
        'Solved the N+1 query problem with DataLoader (batching the queries).',
      ],
    },
    tools: ['Python', 'Django', 'Strawberry GraphQL', 'Git'],
  },
  {
    id: 'ventes',
    name: { fr: 'Gestion des ventes', en: 'Sales management' },
    title: { fr: 'Application web Java EE de gestion des ventes', en: 'Java EE sales management web application' },
    team: { fr: 'Projet de groupe, 3 personnes', en: 'Group project, 3 people' },
    date: '12/2026',
    video: 'ventes', poster: 'ventes',
    repo: 'https://github.com/miraii09/GestionVentes',
    points: {
      fr: [
        "Développement d'une application de gestion des ventes : clients, produits, commandes, bons de livraison, factures et règlements.",
        'Architecture Servlets / JSP / JavaBeans avec accès JDBC à SQL Server, déployée sur Tomcat.',
      ],
      en: [
        'Built a sales management application: customers, products, orders, delivery notes, invoices and payments.',
        'Servlets / JSP / JavaBeans architecture with JDBC access to SQL Server, deployed on Tomcat.',
      ],
    },
    tools: ['Java EE', 'JSP', 'JDBC', 'SQL Server', 'Tomcat', 'HTML/CSS'],
  },
  {
    id: 'summit',
    name: 'Summit Challenge',
    title: { fr: 'Application mobile Android de randonnée « Summit Challenge »', en: '“Summit Challenge” Android hiking app' },
    team: { fr: 'Projet individuel', en: 'Solo project' },
    date: '12/2026',
    video: 'summit', poster: 'summit',
    points: {
      fr: [
        "Développement d'une application Android native de suivi d'ascensions avec chronomètre, check-in par GPS, photo et classement des utilisateurs.",
        'Gestion des rôles (admin / randonneur) et stockage local SQLite synchronisé avec Firebase pour un fonctionnement hors ligne.',
      ],
      en: [
        'Built a native Android app to track climbs, with a stopwatch, GPS check-in, photos and a user leaderboard.',
        'Roles (admin / hiker) and local SQLite storage synced with Firebase so the app works offline.',
      ],
    },
    tools: ['Java', 'Android Studio', 'SQLite', 'Firebase', 'Git'],
  },
]

// "Autres projets" line of the CV.
export const otherProjects = {
  fr: 'Autres projets : gestion d’une coupe nationale de football, application console en Java orientée objet (binôme, 12/2025) ; réseau social modélisé par un graphe pondéré en C – listes d’adjacence, parcours et plus court chemin (binôme, 12/2024).',
  en: 'Other projects: a national football cup manager, an object-oriented Java console app (pair, 12/2025); a social network modelled as a weighted graph in C – adjacency lists, traversals and shortest path (pair, 12/2024).',
}

export const nameOf = (p, lang) => (typeof p.name === 'string' ? p.name : p.name[lang])
