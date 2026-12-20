export type Picture = { image: string; alt: string }
export type Entry = Picture & {
  id: string
  title: string
  category: string
  summary: string
  label: string
  body: string[]
}
export type Pin = Picture & { id: string; title: string; collection: string; tall?: boolean }

export const entries: Entry[] = [
  {
    id: 'noticing', title: 'The art of noticing', category: 'Everyday', image: 'meadow', alt: 'Wild daisies in a meadow at golden hour',
    label: 'May 24, 2025 · 4 min read', summary: 'A small practice in paying attention to the things we usually walk past.',
    body: [
      'There’s a patch of daisies on the way to the grocery store. I’ve walked past it for years, but it took missing the bus one evening to really see it. The sun had slipped behind the buildings, and there they were, still holding a little of the light.',
      'Since then I’ve been keeping a list of things that don’t quite belong on a list: the color of the sky before rain, the way a friend says my name, how the whole apartment smells when it’s warm enough to open the windows.',
      'It’s not a challenge or a ritual I have to get right. It’s just an invitation to pay attention. On days when everything feels too fast, one small, specific detail is usually enough to make the day feel like mine again.',
    ],
  },
  {
    id: 'slow-mornings', title: 'In praise of slow mornings', category: 'Slow Living', image: 'coffee', alt: 'A hand holding a ceramic coffee cup beside a croissant',
    label: 'May 18, 2025 · 3 min read', summary: 'Coffee before screens, an open window, and a morning with nowhere to be.',
    body: [
      'A slow morning in my apartment starts with the rattle of the kettle. While I wait for it, I open the window and listen to the street coming to life: a bicycle, a delivery van, two neighbors calling to each other.',
      'I used to think I needed an entire free day to feel rested. Lately, ten minutes with a good cup of coffee does more for me than a meticulously planned day off.',
      'Sometimes I write a sentence or two. Sometimes I just sit. The point is to give the morning a little room before asking it to be anything.',
    ],
  },
  {
    id: 'permission-to-play', title: 'Permission to play', category: 'Creativity', image: 'paper', alt: 'Layered handwritten pages with a little dried flower',
    label: 'May 9, 2025 · 5 min read', summary: 'A note on making things that don’t have to become anything.',
    body: [
      'Last week I cut up an old envelope and arranged the pieces on my desk until they looked like a tiny house. It wasn’t for a project. No one was waiting to see it. That was the best part.',
      'When every idea has to lead somewhere, it gets harder to start. A pair of scissors and ten spare minutes are a good way to remember that making things can be fun before it’s useful.',
      'If you’re in a creative rut, give yourself a small, silly assignment: draw the chair you’re sitting on without looking down, or make a color palette from whatever’s in your fridge. You don’t have to show anyone.',
    ],
  },
  {
    id: 'window-light', title: 'How the light moves', category: 'Everyday', image: 'window', alt: 'Afternoon light through open windows and linen curtains',
    label: 'April 27, 2025 · 3 min read', summary: 'Watching the same room become a different place throughout the day.',
    body: ['In the morning the light lands on the top shelf. By lunch it has found the kitchen chair. Around four it finally reaches my desk, and I stop what I’m doing to watch it.', 'Taking a few photographs from the same spot made me see my apartment differently. There’s a surprising amount of change in a place I thought I knew by heart.'],
  },
]

export const pins: Pin[] = [
  { id: 'olive', title: 'Olive in the afternoon', collection: 'Earth & Leaf', image: 'olive', alt: 'Olive branches against a sunlit plaster wall', tall: true },
  { id: 'linen', title: 'A window left open', collection: 'Quiet Corners', image: 'window', alt: 'Linen curtains and green plants at a city window' },
  { id: 'petals', title: 'Notes from the meadow', collection: 'Earth & Leaf', image: 'meadow', alt: 'Tiny daisies at sunset' },
  { id: 'paint', title: 'A field guide in paint', collection: 'Paper Things', image: 'botanical', alt: 'Botanical paintings in an open sketchbook', tall: true },
  { id: 'clay', title: 'Clay in warm light', collection: 'Quiet Corners', image: 'ceramics', alt: 'Handmade cream ceramic bowls in sunlight' },
  { id: 'scraps', title: 'A little book of scraps', collection: 'Paper Things', image: 'book', alt: 'Linen-covered book with a pastel collage', tall: true },
]

export const works: Entry[] = [
  { id: 'field-notes', title: 'Field Notes', category: 'Illustration', image: 'botanical', alt: 'Open botanical sketchbook with colored pencils', label: 'Personal project · 2025', summary: 'An illustrated record of the plants along my favorite walking route.', body: ['I brought home a few drawings instead of flowers and turned them into a small collection of botanical studies. I worked in gouache and colored pencil, allowing each page to keep its rough edges and stray marks.', 'The finished work is an eight-page field guide. Each spread pairs a plant I came across on my walks with a note about where I found it.'] },
  { id: 'soft-edges', title: 'Soft Edges', category: 'Editorial Design', image: 'book', alt: 'Hand-bound book in muted pink and sage', label: 'Personal project · 2024', summary: 'A hand-bound zine about keeping the scraps that feel too good to throw away.', body: ['Soft Edges began as an envelope of paper offcuts. Instead of starting with a grid, I let the sizes and shapes of those scraps tell me how the book should come together.', 'I stitched the pages by hand and wrapped the cover in linen. Each spread holds a short note about a place, a person, or an ordinary day.'] },
  { id: 'everyday-vessels', title: 'Everyday Vessels', category: 'Photography', image: 'ceramics', alt: 'Three stacked ceramic bowls in afternoon light', label: 'Photo study · 2024', summary: 'A series about texture and the objects we reach for every day.', body: ['I spent a week photographing the same three bowls at different times of day. The soft light was beautiful, but the harshest light told me the most about the glaze.', 'The final series keeps the frames where you can almost feel the uneven rims.'] },
]
