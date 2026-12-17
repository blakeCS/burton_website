// Working notes. A note with `href` is published and links to its page; a note
// without one is listed under "In progress". Titles for the in-progress notes
// come from Madeline's December 2026 mockup.

// Notes is built but not public yet. Set to true to add the Notes nav link,
// the /notes routes and the design-language teaser on the About page.
export const SHOW_NOTES = false

export type Note = {
  title: string
  description: string
  href?: string
}

export const notes: Note[] = [
  {
    title: 'A working design language',
    description: 'On recurring ideas across artistic and educational practice.',
    href: '/notes/design-language',
  },
  {
    title: 'What the error is teaching',
    description: 'Debugging as a practice of observation and interpretation.',
  },
  {
    title: 'On observing and intervening',
    description: 'What making wind drawings has taught me about designing systems.',
  },
  {
    title: 'When fluency conceals understanding',
    description: 'Questions emerging from work with AI and professional learning.',
  },
]
