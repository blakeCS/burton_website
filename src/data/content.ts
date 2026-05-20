export const navLinks = [
  { label: 'Questions', href: '#questions' },
  { label: 'Work', href: '#work' },
  { label: 'Writing', href: '#writing' },
  { label: 'CV', href: '#cv' },
  { label: 'Contact', href: '#contact' },
] as const

export const focusAreas = [
  {
    icon: '◌',
    title: 'AI, cognition, and learning',
    description:
      'How should educators understand AI as a context for judgment, agency, cognition, and good teaching — not just as a collection of tools?',
  },
  {
    icon: '⌁',
    title: 'Computational learning systems',
    description:
      'How do debugging, systems thinking, design, and computation develop across PK–12 and teacher learning environments?',
  },
  {
    icon: '✦',
    title: 'Making as inquiry',
    description:
      'How do artistic practice, curriculum design, and computational thinking all function as ways of building, testing, and revising ideas?',
  },
] as const

export const guidingQuestions = [
  'How do people learn to debug complex systems, not just correct isolated errors?',
  'What does computational literacy mean when AI can generate plausible answers?',
  'How can learning environments build agency rather than dependence on tools?',
  'How do teachers develop new ways of interpreting student thinking and designing for access?',
  'What can artistic practice teach us about iteration, constraint, composition, and meaning-making?',
  'How do ideas move across contexts without becoming diluted or merely performative?',
] as const

export const projects = [
  {
    tags: ['Curriculum design', 'Higher education', 'AI literacy'],
    title: 'AI, Cognition, and Learning for Teacher Credentialing',
    description:
      'Collaborative curriculum design for PK–12 teacher preparation, focused on AI, cognition, and learning rather than tool adoption or hype-driven implementation.',
  },
  {
    tags: ['Systems design', 'CS education', 'Developmental progression'],
    title: 'Computational Thinking Across PK–12',
    description:
      'Designing coherent pathways that connect unplugged learning, debugging, systems thinking, human-centered design, and programming across grade levels.',
  },
  {
    tags: ['Professional learning', 'Equity', 'Teacher development'],
    title: 'Coaching for Equity in Computer Science',
    description:
      'Designing asynchronous and facilitated learning experiences that help educators move beyond strategy adoption toward deeper shifts in interpretation and practice.',
  },
  {
    tags: ['Learning sciences', 'CS education', 'Failure'],
    title: 'Debugging as a Pedagogical Practice',
    description:
      'Exploring debugging as a way learners notice discrepancies, test assumptions, regulate frustration, and develop more sophisticated relationships with uncertainty.',
  },
  {
    tags: ['Design', 'Art', 'Computation'],
    title: 'Computational Design and Human-Centered Making',
    description:
      'Connecting artistic practice, muralistic wallpaper design, and computational thinking through pattern, constraint, iteration, composition, and audience.',
  },
  {
    tags: ['Leadership', 'Strategy', 'Curriculum systems'],
    title: 'Departmental and Institutional Systems Design',
    description:
      'Building structures, language, and curricular systems that help schools understand computer science as design, systems thinking, and human-centered problem solving.',
  },
] as const

export const writingCategories = [
  {
    icon: '◇',
    title: 'Publications',
    description:
      'AERA paper, research-practice partnership contributions, and future scholarly writing.',
  },
  {
    icon: '✎',
    title: 'Essays',
    description:
      'Parent- and educator-facing writing about CS without computers, debugging as a life skill, AI and judgment, and technology as human design.',
  },
  {
    icon: '↗',
    title: 'Resources',
    description:
      'Talk slides, workshop materials, curriculum frameworks, and practical tools for educators.',
  },
] as const

export const cvHighlights = [
  { label: 'Degrees', value: 'M.S. CS + M.Ed.' },
  { label: 'Research', value: 'AERA + NSF RPP' },
  { label: 'Conferences', value: 'CSTA · LEAD · Empower:MN' },
  { label: 'Practice', value: 'PK–12 CS leadership' },
] as const

export const speakingEngagements = [
  {
    venue: 'CSTA',
    description: 'Annual presentations and workshops for CS educators.',
  },
  {
    venue: 'UMN LEAD Conference',
    description: 'Workshops on AI, cognition, learning, and teacher development.',
  },
  {
    venue: 'Empower:MN',
    description: 'Professional learning focused on educators, systems, and emerging technologies.',
  },
] as const
