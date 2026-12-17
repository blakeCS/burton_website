// Personal design language (after Virgil Abloh's "Personal Design Language",
// Harvard 2013). Drafted December 2026; the working sketchnote lives outside
// this repo. Colors reuse the site's tag colors.

export type Principle = {
  num: number
  name: string
  note: string
  color: string
}

export const principles: Principle[] = [
  {
    num: 1,
    name: 'Surface the invisible',
    note: 'Guided by empathy, raise the voices a system overlooks up to where we can all see them.',
    color: 'var(--c-systems)',
  },
  {
    num: 2,
    name: 'Attend to conditions, not outcomes',
    note: 'Craft the conditions for people to thrive, then pay attention to what grows and nurture the space.',
    color: 'var(--c-listening)',
  },
  {
    num: 3,
    name: 'Work to the heartwood',
    note: 'We sometimes mistake fluency for understanding. Think deeply, and keep exploring until the familiar reads differently.',
    color: 'var(--c-equity)',
  },
  {
    num: 4,
    name: 'Let the material resist',
    // TODO(Madeline): finish "vulnerable to ..." - drafted as "being changed by what pushes back".
    note: 'See the signal in friction, be open to differing opinions, and be vulnerable to being changed by what pushes back.',
    color: 'var(--c-debugging)',
  },
  {
    num: 5,
    name: 'Listen for the current',
    note: 'Notice what keeps showing up in different places, and follow the thread that runs through them.',
    color: 'var(--c-making)',
  },
  {
    num: 6,
    name: 'It is all unfinished work',
    note: 'Ideas are meant for iteration.',
    color: 'var(--espresso)',
  },
]
