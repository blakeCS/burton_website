export type Tag = 'debugging' | 'systems' | 'equity' | 'making' | 'listening' | 'transfer'

export interface Project {
  id: number
  index: string
  title: string
  tags: Tag[]
  description: string
  status: string
}

export interface FragmentEntry {
  id: number
  side: 'left' | 'right'
  label: string
  text: string
  attr: string
}

export const PROJECTS: Project[] = [
  {
    id: 0, index: '01',
    title: 'Coaching for Equity in Computer Science',
    tags: ['equity', 'listening'],
    status: 'Active · NSF RPP',
    description: 'A research-practice partnership with the Northern Lights Collaborative translating equity-centered coaching practices into scalable professional learning for CS educators. The work targets shifts in how teachers interpret student thinking — not surface-level strategy adoption.',
  },
  {
    id: 1, index: '02',
    title: 'Reimagining Data Science as Data Storytelling',
    tags: ['debugging', 'equity', 'systems', 'making'],
    status: 'Active · CSTA 2026',
    description: 'A human-centered high school data science curriculum built around interpretation, narrative, and visual communication. Students move through a Fact → Pattern → Implication → Stake framework, culminating in a podcast — an argument made through a medium, not a report submitted to a teacher.',
  },
  {
    id: 2, index: '03',
    title: 'Objective-Based Teaching and Learning Initiative',
    tags: ['systems', 'equity'],
    status: 'Completed',
    description: "A schoolwide redesign of grading and reporting around transferable skills, cognitive objectives, and evidence of learning. The initiative concluded, but the documentation endures — a case study in what it takes to redesign assessment culture, and what it costs when institutional conditions aren't ready.",
  },
  {
    id: 3, index: '04',
    title: 'Computational & Design Thinking Task Force',
    tags: ['listening', 'systems', 'making'],
    status: 'Active',
    description: 'An institutional effort to build shared language and frameworks for computational and design thinking across disciplines and divisions. The design work — the frameworks, facilitation structures, and vocabulary — is the intellectual contribution; the institution is where it was tested.',
  },
  {
    id: 4, index: '05',
    title: 'Computational Design & Artistic Practice',
    tags: ['making'],
    status: 'Ongoing',
    description: 'Work at the intersection of artistic composition, systems thinking, pattern, and materiality. Murals, wallpaper, peel-and-stick collections, plaster installations — objects that emerge from the same iterative logic as curriculum design, just in a different medium. This is the work that belongs to no institution.',
  },
  {
    id: 5, index: '06',
    title: 'Computational Thinking Across PK–12',
    tags: ['debugging', 'systems', 'equity', 'transfer'],
    status: 'Active',
    description: 'A developmental framework for computational thinking that extends beyond programming into systems thinking, debugging, design, abstraction, and inquiry. Built to travel across disciplines and grade levels without losing coherence — or becoming a checklist.',
  },
  {
    id: 6, index: '07',
    title: 'Debugging as a Pedagogical Practice',
    tags: ['debugging'],
    status: 'Active',
    description: "Reframing debugging as a cognitive and emotional learning process — tied to interpretation, persistence, discrepancy noticing, and systems reasoning. The question isn't how to fix the error; it's what the error is teaching and how a teacher creates conditions for that learning to happen.",
  },
  {
    id: 7, index: '08',
    title: 'Designing CS Without Computers (PK–1)',
    tags: ['equity', 'transfer'],
    status: 'Active',
    description: 'Early childhood computational thinking grounded in embodied learning, play, and human-centered problem solving — without screens. Built for teachers who aren\'t CS specialists, and for children who think with their hands before they think with keyboards.',
  },
  {
    id: 8, index: '09',
    title: 'Human-Centered iOS App Design Curriculum',
    tags: ['making', 'listening', 'debugging'],
    status: 'Active',
    description: 'An introductory programming curriculum where students learn software development through human-centered design, interaction, and creative problem solving. Syntax is the material, not the point — the point is learning to build for someone other than yourself.',
  },
  {
    id: 9, index: '10',
    title: 'Professional Learning Systems for CS Educators',
    tags: ['equity', 'transfer'],
    status: 'Active',
    description: "Long-form professional learning experiences designed for sustained pedagogical growth — not one-day workshops. Built around the idea that teachers need the same conditions for learning that they're asked to create for students: time, reflection, community, and genuine challenge.",
  },
  {
    id: 10, index: '11',
    title: 'AI, Cognition, and Learning for Teacher Credentialing',
    tags: ['systems', 'transfer', 'equity', 'listening'],
    status: 'Active',
    description: 'Learning experiences for teacher preparation that treat AI as a cognitive, pedagogical, and societal shift — not a classroom toolset to be adopted. The goal is durable understanding of what AI does to thinking, to agency, and to the conditions of learning.',
  },
  {
    id: 11, index: '12',
    title: 'Departmental Systems Design for PK–12 CS',
    tags: ['systems', 'listening'],
    status: 'Active',
    description: 'Building the coherent structures a CS department needs to have an identity — curriculum progression, communication, and institutional understanding of what the field is and why it matters. The invisible architecture that makes everything else legible.',
  },
]

export const ALL_TAGS: Tag[] = ['debugging', 'systems', 'equity', 'making', 'listening', 'transfer']

export const FRAGMENT_FALLBACK: FragmentEntry[] = [
  { id: 0,  side: 'right', label: 'Field note',        text: "The teachers who grow the most aren't the ones who learn new strategies. They're the ones who start seeing students differently.",               attr: 'coaching debrief 2023' },
  { id: 1,  side: 'left',  label: 'Observation',       text: 'The podcast changed what students were willing to claim. A report is submitted. A podcast is published. The audience changes everything.',      attr: 'curriculum notes' },
  { id: 2,  side: 'right', label: 'Unfinished thought', text: "A project that ends isn't a failure. Sometimes the most useful thing a design leaves behind is documentation of what the institution wasn't ready for yet.", attr: '' },
  { id: 3,  side: 'left',  label: 'Note',              text: 'The framework belongs to the people who use it. The thinking that produced it belongs to whoever did the thinking.',                             attr: '' },
  { id: 4,  side: 'right', label: 'Studio note',       text: 'Ecoprinting taught me something about constraint that I kept trying to teach in CS: the material resists, and the resistance is the lesson.',   attr: 'sketchbook 2022' },
  { id: 6,  side: 'left',  label: 'Working idea',      text: 'Three levels: fix it. Understand it. Prevent it. Most teaching stops at the first. The third is where identity forms.',                          attr: '' },
  { id: 8,  side: 'right', label: 'Observation',       text: 'The moment a student realizes their app has to work for someone else — not just compile — is the moment the design thinking starts.',            attr: '' },
  { id: 10, side: 'left',  label: 'Question',          text: "What does it mean to understand AI well enough to teach well in its presence? Not use it. Not resist it. Think clearly near it.",                attr: '' },
]

export function parseFragmentsCSV(text: string): FragmentEntry[] {
  const lines = text.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  return lines.slice(1).map(line => {
    const cols: string[] = []
    let cur = '', inQ = false
    for (const ch of line) {
      if (ch === '"') { inQ = !inQ }
      else if (ch === ',' && !inQ) { cols.push(cur); cur = '' }
      else { cur += ch }
    }
    cols.push(cur)
    const obj: Record<string, string> = {}
    headers.forEach((h, i) => { obj[h] = (cols[i] || '').trim() })
    return {
      id:    parseInt(obj.id),
      side:  obj.side as 'left' | 'right',
      label: obj.label,
      text:  obj.text,
      attr:  obj.attr || '',
    }
  })
}
