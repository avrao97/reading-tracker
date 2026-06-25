// Sample books pre-loaded on first run so views aren't empty during development.
// These are written to localStorage the very first time the app opens.
const sampleBooks = [
  {
    id: 1,
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Entrepreneurship',
    status: 'finished',
    rating: 5,
    takeaways: '',
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 2,
    title: 'Meditations',
    author: 'Marcus Aurelius',
    category: 'Philosophy',
    status: 'reading',
    rating: null,
    takeaways: '',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 3,
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Business',
    status: 'queue',
    rating: null,
    takeaways: '',
    createdAt: Date.now(),
  },
]

export default sampleBooks
