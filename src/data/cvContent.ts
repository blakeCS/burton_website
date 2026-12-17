// CV content for the About page: a short, selected CV in the style of a
// designer's or engineer's portfolio site. Source: "Burton.Madeline.Resume
// 2026.docx" (Google Drive), plus presentations added December 2026.
// Contact details from the résumé (address, phone, personal email) are left
// out on purpose: this page is public.

export type CvEntry = {
  years: string
  title: string
  org?: string
  note?: string
  link?: { label: string; href: string }
  upcoming?: boolean
}

export const experience: CvEntry[] = [
  {
    years: '2025 – now',
    title: 'Instructional Designer',
    org: 'Northern Lights Center for Computing Education (NLC), University of Minnesota',
    note: "Building NLC's AI courses for PK–12 educators, writing the content and designing the course experience in Canvas.",
  },
  {
    years: '2017 – now',
    title: 'Digital Learning Specialist → CS Department Chair',
    org: 'The Blake School',
    note: 'Founded the CS department and built a contiguous PK–12 pathway, with the curriculum system and review cycle that keep it coherent.',
  },
  {
    years: '2023 – 2025',
    title: 'Instructional Coach & PD Co-lead',
    org: 'Code Savvy · Coaching for Equity in CS (NSF)',
    note: 'Co-led professional development for a national research-practice partnership and built its publicly released coaching course.',
  },
  {
    years: '2013 – 2023',
    title: 'Curriculum Developer → PD & Curriculum Designer',
    org: 'Code.org',
    note: 'Co-authored the AP CS Principles and AP CS A curricula, still used in thousands of classrooms, and trained 200+ teachers nationally.',
  },
  {
    years: '2015 – 2017',
    title: 'Founding Design Team',
    org: 'Denver School of Innovation and Sustainable Design',
    note: 'Helped design a new public school and launched Ravens Ink, a student-run print shop that still runs.',
  },
]

// Studio practice, from Madeline's own description of her B.F.A. work and
// later alternative-process printing. Add years and images when available.
export const studio: CvEntry[] = [
  {
    years: '',
    title: 'Cyanotype installation',
    org: 'B.F.A. work, Cornell University',
    note: 'Covered a 10-by-14 elevator-lobby gallery floor to ceiling with cyanotypes mounted in window frames I built, so anyone stepping off the elevator stood inside the prints.',
  },
  {
    years: '',
    title: 'Wind drawings',
    org: 'B.F.A. senior series',
    note: 'Markers tied to willow and maple branches drew on paper as the wind moved them. Each drawing hung at the angle its branch drew it and was titled with that day’s weather.',
  },
  {
    years: '',
    title: 'Alternative-process printing',
    note: 'Cyanotype, kallitype and gum prints, layered with gold thread and pastel.',
  },
  {
    years: '',
    title: 'Ecoprinting',
    note: 'Leaf prints on paper and fabric, made by steaming plants against the surface.',
  },
]

export const papers: CvEntry[] = [
  {
    years: '2025',
    title: 'Creating and Refining an Equity-Focused Coaching Program for High School Computer Science Teachers',
    org: 'AERA Annual Meeting',
    note: 'Jennifer Rosato, Madeline Burton & Brad Haugen.',
    link: { label: 'Paper →', href: 'https://par.nsf.gov/biblio/10634317' },
  },
  {
    years: '2023',
    title: 'Code Dialogue',
    org: 'CSTA Annual Conference',
    note: 'A prototype web app for two-way feedback on student programming projects. Written 2022.',
    link: {
      label: 'Paper →',
      href: 'https://drive.google.com/file/d/1Y33rKfX0xIs_fdprV6VLkpF4e7B69RPO/view?usp=sharing',
    },
  },
]

export const talks: CvEntry[] = [
  { years: '2027', title: 'Data Science Education K–12 Conference', upcoming: true },
  { years: '2026', title: 'EmpowerCS', org: 'University of Minnesota' },
  { years: '2025', title: 'CSTA Annual Conference', org: 'Workshop' },
  { years: '2024', title: 'CSTA Annual Conference', org: 'Breakout session' },
  { years: '2015 – 2023', title: 'Code.org TeacherCon', org: 'National facilitator' },
]

export const initiatives: CvEntry[] = [
  {
    years: '',
    title: 'Computational & Design Thinking Task Force',
    org: 'Chair · integrating CDT across PK–12',
  },
  {
    years: '',
    title: 'Coaching for Equity in Computer Science',
    org: 'Designer · public asynchronous course, 90+ hours',
  },
  {
    years: '',
    title: 'Objective-Based Teaching & Learning',
    org: 'Lead developer · schoolwide assessment redesign',
  },
]

export const recognition: CvEntry[] = [
  { years: '', title: 'One of 100 “Superstar” teachers', org: 'National Science Foundation' },
  { years: '', title: '“Influential Computer Science Teacher”', org: 'U.S. Department of Education' },
  { years: '', title: 'Invited guest, Hour of Code', org: 'The White House' },
]

export const education: CvEntry[] = [
  { years: '', title: 'M.S. Computer Science, HCI & AI', org: 'Georgia Institute of Technology' },
  { years: '', title: 'M.S.Ed.', org: 'Johns Hopkins University' },
  { years: '', title: 'B.A. Computer Science · B.F.A. Photography', org: 'Cornell University' },
]
