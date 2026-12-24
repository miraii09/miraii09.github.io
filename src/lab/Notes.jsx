import { useEffect, useState } from 'react'

// Each lab note explains one project with a small interactive diagram.
// Everything shown comes from the CV or from what the project's demo video shows.

// N+1: the numbers are the ones shown in the GraphQL demo video.
function NPlusOne({ lang }) {
  const [fast, setFast] = useState(false)
  const L = lang === 'fr'
  const queries = fast ? 4 : 1056
  return (
    <div className="demo n1">
      <div className="toggle" role="group" aria-label={L ? 'Mode de chargement' : 'Loading mode'}>
        <button aria-pressed={!fast} onClick={() => setFast(false)}>{L ? 'Classique (N+1)' : 'Classic (N+1)'}</button>
        <button aria-pressed={fast} onClick={() => setFast(true)}>{L ? 'Optimisé (DataLoader)' : 'Optimised (DataLoader)'}</button>
      </div>
      <div className="figures">
        <p><b>{queries}</b>{L ? 'requêtes SQL' : 'SQL queries'}</p>
        <p><b>{fast ? '670 ms' : L ? '3,29 s' : '3.29 s'}</b>{L ? 'temps de réponse' : 'response time'}</p>
      </div>
      <div className="dots" aria-hidden="true">{Array.from({ length: 264 }, (_, i) => <i key={i} className={fast && i >= 4 ? 'off' : ''} />)}</div>
      <p className="small">{L
        ? 'Chaque point vaut 4 requêtes. Avec DataLoader, les requêtes sont regroupées : 1056 → 4, réponse 4,9× plus rapide, résultats identiques. Le temps dépend de la machine.'
        : 'Each dot is 4 queries. With DataLoader the queries are batched: 1056 → 4, a 4.9× faster response, identical results. The time depends on the machine.'}</p>
    </div>
  )
}

// Planner → Executor → Critic, with the fault injection and fallback of scenario 2.
function Agents({ lang }) {
  const L = lang === 'fr'
  const [fault, setFault] = useState(false)
  const [step, setStep] = useState(0)
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (calm) return
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 1100)
    return () => clearInterval(id)
  }, [calm])
  const nodes = ['Planner', 'Executor', 'Critic']
  return (
    <div className="demo agents">
      <ol className="chain">
        {nodes.map((n, i) => <li key={n} className={step === i || calm ? 'on' : ''}>{n}</li>)}
      </ol>
      <div className={'api' + (fault ? ' broken' : '')}>
        <span>{L ? 'API simulée' : 'Simulated API'}</span>
        <span>{fault ? (L ? 'panne injectée → repli automatique' : 'fault injected → automatic fallback') : (L ? 'répond normalement' : 'responding normally')}</span>
      </div>
      <button className="btn ghost small" onClick={() => setFault(!fault)} aria-pressed={fault}>
        {fault ? (L ? 'Retirer la panne' : 'Remove the fault') : (L ? 'Injecter une panne' : 'Inject a fault')}
      </button>
      <p className="small">{L
        ? 'Mon travail : l’interface Streamlit à 5 onglets, le cache de mémoïsation et le scénario 2.'
        : 'My part: the 5-tab Streamlit interface, the memoization cache and scenario 2.'}</p>
    </div>
  )
}

// TuniChain: the parts named in the CV, and the correction loop on quotas.
function TuniChain({ lang }) {
  const L = lang === 'fr'
  const [over, setOver] = useState(false)
  return (
    <div className="demo tuni">
      <div className="pipe">
        <span>{L ? 'Demande en darija' : 'Request in darija'}</span>
        <span>LLM (Groq)</span>
        <span className={over ? 'warn' : ''}>{L ? 'Outils MCP : quotas régionaux' : 'MCP tools: regional quotas'}</span>
        <span className={over ? 'dim' : 'ok'}>{L ? 'Décision d’allocation validée' : 'Validated allocation decision'}</span>
      </div>
      {over && <p className="loop">{L ? '↺ Quota dépassé : la boucle de correction automatique relance la décision.' : '↺ Quota exceeded: the automatic correction loop retries the decision.'}</p>}
      <button className="btn ghost small" onClick={() => setOver(!over)} aria-pressed={over}>
        {over ? (L ? 'Demande dans le quota' : 'Request within quota') : (L ? 'Simuler un dépassement' : 'Simulate an overrun')}
      </button>
      <p className="small">{L
        ? 'L’agent est aussi relié à la détection d’anomalies (Isolation Forest, Z-score), à une API Django REST et à un registre Solidity. Le workflow complet en 8 étapes est dans le dépôt.'
        : 'The agent is also connected to anomaly detection (Isolation Forest, Z-score), a Django REST API and a Solidity registry. The full 8-step workflow is in the repository.'}</p>
    </div>
  )
}

const Steps = ({ items, className = '' }) => <ol className={'steps ' + className}>{items.map((x) => <li key={x}>{x}</li>)}</ol>
const Layers = ({ items }) => <div className="layers">{items.map((x) => <span key={x}>{x}</span>)}</div>

export const notes = [
  {
    id: 'graphql', title: { fr: 'Le problème N+1 en GraphQL', en: 'The N+1 problem in GraphQL' },
    text: { fr: 'Une requête GraphQL imbriquée peut déclencher une requête SQL par élément. DataLoader les regroupe.', en: 'A nested GraphQL query can fire one SQL query per item. DataLoader batches them.' },
    tools: ['Python', 'Django', 'Strawberry GraphQL', 'GraphQL'], Demo: NPlusOne,
  },
  {
    id: 'tunichain', title: { fr: 'Un agent IA qui respecte des quotas', en: 'An AI agent that respects quotas' },
    text: { fr: 'Agent à états construit avec LangGraph : il comprend une demande d’eau et ne valide qu’une allocation conforme.', en: 'A stateful agent built with LangGraph: it understands a water request and only validates a compliant allocation.' },
    tools: ['Python', 'LangGraph', 'MCP', 'Django REST Framework', 'Django', 'PostgreSQL', 'Solidity', 'Docker', 'Git'], Demo: TuniChain,
  },
  {
    id: 'agents', title: { fr: 'Planner → Executor → Critic', en: 'Planner → Executor → Critic' },
    text: { fr: 'Architecture multi-agent pour le suivi de production industrielle, testée avec injection de pannes.', en: 'A multi-agent architecture for industrial production monitoring, tested with fault injection.' },
    tools: ['Python', 'Streamlit', 'pandas'], Demo: Agents,
  },
  {
    id: 'ventes', title: { fr: 'Le parcours d’une vente', en: 'The journey of a sale' },
    text: { fr: 'Les documents gérés par l’application, puis les couches de son architecture Java EE.', en: 'The documents the application manages, then the layers of its Java EE architecture.' },
    tools: ['Java EE', 'JSP', 'JDBC', 'SQL Server', 'Tomcat', 'HTML/CSS', 'Java'],
    Demo: ({ lang }) => (<div className="demo">
      <Steps items={lang === 'fr' ? ['Commande', 'Bon de livraison', 'Facture', 'Règlement'] : ['Order', 'Delivery note', 'Invoice', 'Payment']} />
      <Layers items={['Servlets / JSP / JavaBeans', 'JDBC', 'SQL Server', lang === 'fr' ? 'déployé sur Tomcat' : 'deployed on Tomcat']} />
    </div>),
  },
  {
    id: 'summit', title: { fr: 'Une application qui marche hors ligne', en: 'An app that works offline' },
    text: { fr: 'Summit Challenge stocke les données en local avec SQLite et les synchronise avec Firebase. Deux rôles : admin et randonneur.', en: 'Summit Challenge stores data locally with SQLite and syncs it with Firebase. Two roles: admin and hiker.' },
    tools: ['Java', 'Android Studio', 'SQLite', 'Firebase', 'Git'],
    Demo: ({ lang }) => (<div className="demo">
      <Layers items={[lang === 'fr' ? 'Téléphone : SQLite' : 'Phone: SQLite', '⇄', 'Firebase (Authentication, Firestore)']} />
      <Steps className="flat" items={lang === 'fr' ? ['Chronomètre', 'Check-in GPS', 'Photo', 'Classement'] : ['Stopwatch', 'GPS check-in', 'Photo', 'Leaderboard']} />
    </div>),
  },
  {
    id: 'tunimarket', title: { fr: 'De l’entrepôt au tableau de bord', en: 'From warehouse to dashboard' },
    text: { fr: 'La chaîne décisionnelle du cas TuniMarket, pour analyser les ventes.', en: 'The BI chain of the TuniMarket case, to analyse sales.' },
    tools: ['Power BI', 'Power Query', 'DAX', 'SQL'],
    Demo: ({ lang }) => <div className="demo"><Steps items={lang === 'fr' ? ['Entrepôt en étoile', 'Power Query', 'Mesures DAX', 'Tableau de bord Power BI'] : ['Star-schema warehouse', 'Power Query', 'DAX measures', 'Power BI dashboard']} /></div>,
  },
  {
    id: 'audit', title: { fr: 'Trois tests, trois outils', en: 'Three tests, three tools' },
    text: { fr: 'Audit de sécurité réseau sur 3 machines virtuelles, depuis Kali Linux.', en: 'Network security audit on 3 virtual machines, from Kali Linux.' },
    tools: ['Kali Linux', 'Wireshark', 'Nmap', 'John the Ripper', 'Linux'],
    Demo: ({ lang }) => (<div className="demo"><dl className="pairs">
      <div><dt>Wireshark</dt><dd>{lang === 'fr' ? 'capture FTP / SSH' : 'FTP / SSH capture'}</dd></div>
      <div><dt>Nmap</dt><dd>{lang === 'fr' ? 'scan de ports et de vulnérabilités' : 'port and vulnerability scan'}</dd></div>
      <div><dt>John the Ripper</dt><dd>{lang === 'fr' ? 'test de mots de passe' : 'password testing'}</dd></div>
    </dl></div>),
  },
  {
    id: 'agenda', title: { fr: 'Une application en couches', en: 'A layered application' },
    text: { fr: 'Agenda JavaFX avec persistance Oracle via JDBC et requêtes préparées.', en: 'A JavaFX calendar with Oracle storage through JDBC and prepared statements.' },
    tools: ['Java', 'JavaFX', 'JDBC', 'Oracle'],
    Demo: ({ lang }) => <div className="demo"><Layers items={[lang === 'fr' ? 'Interface JavaFX' : 'JavaFX interface', lang === 'fr' ? 'Validation des champs' : 'Field validation', 'JDBC (CRUD)', 'Oracle']} /></div>,
  },
]
