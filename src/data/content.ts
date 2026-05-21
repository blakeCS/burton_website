export const navLinks = [
  { label: 'Questions', href: '#questions' },
  { label: 'Work', href: '#work' },
  { label: 'Thinking in public', href: '#thinking' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export const gravityItems = [
  {
    botanical: '/Yarrow.png',
    title: 'Surfacing the invisible',
    description:
      "Technology, computation, and design as tools for revealing what's hidden in systems, in learning, in communities.",
  },
  {
    botanical: '/Daisy.png',
    title: 'Making as inquiry',
    description:
      'Artistic practice, curriculum design, and computational thinking as parallel forms of building, testing, and revising ideas.',
  },
  {
    botanical: '/Lupine.png',
    title: 'Technology in service of people',
    description:
      'How AI, computation, and digital tools deepen thinking, expand participation, and strengthen communities — when used with intention.',
  },
  {
    botanical: '/Anise Hyssop.png',
    title: 'Trust as infrastructure',
    description:
      'Learning, coaching, and institutional change all depend on relational conditions that have to be built before anything else works.',
  },
]

export const guidingQuestions = [
  {
    num: '01',
    text: 'How do people learn to debug — and what does the move from fix it to understand it to prevent it actually require of a teacher?',
  },
  {
    num: '02',
    text: 'What does computational literacy mean when AI can generate a plausible answer to almost anything?',
  },
  {
    num: '03',
    text: 'What does it mean to listen to a learner — and how does that kind of attention change what a teacher designs?',
  },
  {
    num: '04',
    text: 'What can artistic practice, constraint, and iteration teach us about how ideas get made and revised?',
  },
  {
    num: '05',
    text: 'Who gets to see themselves as a computer scientist, and what does curriculum have to do to change that?',
  },
  {
    num: '06',
    text: 'How do ideas travel across contexts — from a classroom to a school to a field — without losing the thing that made them matter?',
  },
] as const

export const projects = [
  {
    slug: 'ai-cognition-learning',
    workPageId: 10,
    tags: ['Curriculum design', 'AI literacy', 'Teacher preparation'],
    title: 'AI, Cognition, and Learning for Teacher Credentialing',
    description:
      'Collaborative curriculum design for PK–12 teacher preparation focused on AI, cognition, and learning — rather than tool adoption or hype-driven implementation. Built for durable understanding across institutional contexts.',
    featured: true,
  },
  {
    slug: 'computational-thinking-pk12',
    workPageId: 5,
    tags: ['CS education', 'Systems design'],
    title: 'Computational Thinking Across PK–12',
    description:
      'Coherent pathways connecting unplugged learning, debugging, systems thinking, human-centered design, and programming across grade levels.',
    featured: false,
  },
  {
    slug: 'coaching-equity-cs',
    workPageId: 0,
    tags: ['Professional learning', 'Equity'],
    title: 'Coaching for Equity in CS',
    description:
      'Learning experiences that help educators move beyond strategy adoption toward deeper shifts in how they interpret student thinking.',
    featured: false,
  },
  {
    slug: 'debugging-pedagogical-practice',
    workPageId: 6,
    tags: ['Learning sciences', 'Pedagogy'],
    title: 'Debugging as a Pedagogical Practice',
    description:
      'Exploring debugging as a way learners notice discrepancies, test assumptions, regulate frustration, and develop relationships with uncertainty.',
    featured: false,
  },
  {
    slug: 'computational-design-making',
    workPageId: 4,
    tags: ['Design', 'Art', 'Computation'],
    title: 'Computational Design and Making',
    description:
      'Connecting artistic practice and computational thinking through pattern, constraint, iteration, composition, and audience.',
    featured: false,
  },
] as const

export const thinkingCategories: {
  botanical: string
  title: string
  entries: { label: string; title: string }[]
  footerLabel: string
}[] = [
  {
    botanical: '/Poppy Small.png',
    title: 'Essays & posts',
    entries: [
      { label: 'Recent', title: 'What debugging teaches us about how people learn' },
      { label: 'Recent', title: 'CS without computers: why unplugged still matters' },
      { label: 'Recent', title: 'AI and judgment: what educators need to understand first' },
    ],
    footerLabel: 'All essays & posts →',
  },
  {
    botanical: '/Wheat.png',
    title: 'Publications',
    entries: [
      { label: 'AERA 2024', title: 'Research-practice partnership contributions in CS education' },
      {
        label: 'In progress',
        title: 'Scholarly writing at the intersection of CS education, learning science, and equitable design.',
      },
    ],
    footerLabel: 'All publications →',
  },
  {
    botanical: '/Yarrow.png',
    title: 'Resources',
    entries: [
      { label: 'Curriculum', title: 'PK–12 computational thinking framework' },
      { label: 'Workshop', title: 'Talk slides and facilitation guides' },
      { label: 'Tools', title: 'Practical tools for CS educators' },
    ],
    footerLabel: 'All resources →',
  },
]

export const cvChips = [
  'M.S. Computer Science',
  'M.Ed.',
  'AERA',
  'NSF RPP',
  'CSTA',
  'PK–12 CS leadership',
] as const
