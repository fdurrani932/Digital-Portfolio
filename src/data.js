export const A = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')

export const CV = A('/docs/Fakhir_Masood_Durrani_CV.pdf')
export const LETTER_PDF = A('/docs/Motivation_Letter.pdf')
export const EMAIL = 'fakhirmasood7@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/fakhir-masood-durrani-105268306/'
export const PHONE = '+92 305 2331367'

export const software = [
  { n: 'AutoCAD', t: 'Drafting' }, { n: 'Revit', t: 'BIM' }, { n: 'Civil 3D', t: 'Corridors & grading' },
  { n: 'PLAXIS', t: 'Geotechnical FEM' }, { n: 'Primavera', t: 'Scheduling' }, { n: 'SolidWorks', t: '3D modelling' },
  { n: 'MS Office', t: 'Word · Excel · PPT' }, { n: 'C++ / Python', t: 'Programming' },
]

export const experience = [
  { when: 'Jul · 3 weeks', role: 'Intern', org: 'Future Development Holdings — Capital Smart City, Islamabad', body: 'Began 6 July. Three weeks inside a large-scale master-planned smart-city development: site coordination, drawings and live construction workflow.', tag: 'Site' },
  { when: 'After FDH', role: 'Intern', org: 'J7 Emporium, Multi Gardens B-17, Islamabad', body: 'Followed on directly from Capital Smart City with a commercial-development internship at Multi Gardens B-17.', tag: 'Commercial' },
  { when: '17 Aug – 29 Sep · 42 days', role: 'Summer Intern', org: 'Hazrat Shoaib Govt. Contractor, Dir Lower', body: 'Completed a 42-day government-contractor internship; certified for dedication, hard work and discipline.', tag: 'Contracting', cert: 'internship' },
  { when: 'Feb 2024 – now', role: 'Freelance Engineer', org: 'Fiverr', body: 'Civil designs and structural drawings in AutoCAD, Revit and Civil 3D, plus C++ and Python programming for clients.', tag: 'Design' },
  { when: 'Aug 2025 – Jan 2026', role: 'Data Organiser', org: 'Online Tasks', body: 'Managed landmark and point datasets, organising tourists and landmarks accurately at volume.', tag: 'Data' },
]

export const certs = [
  { id: 'autocad', img: A('/certs/cert-autocad.jpg'), title: 'Autodesk AutoCAD Civil 3D', by: 'CED Proctorial Board · UET Peshawar (Nowshera)', note: '13 Jul – 13 Aug' },
  { id: 'ai', img: A('/certs/cert-ai.jpg'), title: 'Artificial Intelligence', by: 'Digital Skills Center', note: '1-month course' },
  { id: 'canva', img: A('/certs/cert-canva.jpg'), title: 'Canva Certified Creative', by: 'Digital Skills Center', note: '2-month course' },
  { id: 'amazon', img: A('/certs/cert-amazon.jpg'), title: 'Amazon 3-in-1', by: 'Digital Skills Center', note: '2-month course' },
  { id: 'english', img: A('/certs/cert-english.jpg'), title: 'Spoken English', by: 'Digital Skills Center', note: '1-month course' },
]

export const layers = [
  { k: 'Foundation', d: 'Soil, bearing capacity and settlement — modelled in PLAXIS.', s: 'PLAXIS' },
  { k: 'Substructure', d: 'Piers, abutments and load paths. Civil 3D grading and earthwork.', s: 'Civil 3D' },
  { k: 'Superstructure', d: 'Frames and trusses sized for axial load, triangulated for stability.', s: 'Revit · AutoCAD' },
  { k: 'Deck & Services', d: 'Coordinated BIM models and construction drawings.', s: 'Revit' },
  { k: 'Programme', d: 'Activities, critical path and resources scheduled in Primavera.', s: 'Primavera' },
]

export const projects = [
  { n: '01', t: 'Hydraulic Bridge', d: 'A team model demonstrating Pascal’s Law — a “moving bridge” lifting to let seaside traffic through.' },
  { n: '02', t: 'Truss Bridge', d: 'Ice-cream-stick truss demonstrating triangulation, with members designed to carry load axially.' },
]
