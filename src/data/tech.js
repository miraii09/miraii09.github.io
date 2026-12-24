import { cvSkills } from './profile.js'
import { projects } from './projects.js'

// One list of technologies: the CV skills plus the tools used in projects.
// "from" says where each one comes from: 'cv', 'projects' or both.
const label = (x, lang) => (typeof x === 'string' ? x : x[lang])

// Names that mean the same thing are merged here (project spelling → CV spelling).
const same = { 'Django REST Framework': 'Django', 'Strawberry GraphQL': 'GraphQL' }

export function techList(lang) {
  const map = new Map()
  const add = (name, group, from) => {
    const key = name.toLowerCase()
    const t = map.get(key) || { name, group, from: new Set(), projects: [] }
    t.from.add(from)
    map.set(key, t)
    return t
  }
  for (const g of cvSkills) for (const s of g.items) add(label(s, lang), label(g.group, lang), 'cv')
  const extra = { fr: 'Découverts en projet', en: 'Learned in projects' }[lang]
  for (const p of projects) {
    for (const tool of p.tools) {
      const t = map.get(tool.toLowerCase()) || add(tool, extra, 'projects')
      t.from.add('projects')
      t.projects.push(p.id)
      const main = same[tool] && map.get(same[tool].toLowerCase())
      if (main && !main.projects.includes(p.id)) { main.projects.push(p.id); main.from.add('projects') }
    }
  }
  return [...map.values()]
}

// Words a recruiter might type, mapped to the names above (used by the Studio).
export const aliases = {
  'js': 'JavaScript', 'reactjs': 'React', 'react.js': 'React', 'node': 'Node.js', 'nodejs': 'Node.js',
  'postgres': 'PostgreSQL', 'postgresql': 'PostgreSQL', 'powerbi': 'Power BI', 'power bi': 'Power BI',
  'html': 'HTML/CSS', 'css': 'HTML/CSS', 'jee': 'Java EE', 'j2ee': 'Java EE', 'jakarta ee': 'Java EE',
  'c sharp': 'C#', 'csharp': 'C#', 'dotnet': '.NET', 'asp.net': '.NET', 'odoo': 'ERP (Odoo)', 'erp': 'ERP (Odoo)',
  'scrum': 'Scrum/Agile', 'agile': 'Scrum/Agile', 'rest': 'REST API', 'api rest': 'REST API', 'fastapi': 'FastAPI',
  'pandas': 'pandas', 'sql server': 'SQL Server', 'mssql': 'SQL Server', 'android': 'Android Studio',
  'blockchain': 'Solidity', 'drf': 'Django REST Framework',
  'strawberry': 'Strawberry GraphQL', 'john': 'John the Ripper', 'kali': 'Kali Linux', 'firestore': 'Firebase',
}
