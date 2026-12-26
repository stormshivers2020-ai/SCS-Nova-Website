/**
 * Public book identity from the published interior, wrap, and campaign art.
 * No private/unpublished names.
 */

export const RAVEN_AMAZON_SEARCH =
  "https://www.amazon.com/s?k=RAVEN+Continuity+Remains+Storm+Caurice+Shivers";

export const ravenBookOne = {
  title: "RAVEN",
  subtitle: "Continuity Remains",
  series: "RAVEN",
  seriesNumber: 1,
  author: "Storm Caurice Shivers",
  imprint: "An SCSNova Original Novel",
  quote: "I don't see the future. I remember the pattern before it happens.",
  tagline: "Memory has a price. So does power.",
  campaignLine: "One man. A fractured identity. A story of what remains.",
  coverSrc: "/raven/covers/book-01-continuity-remains.jpg",
  wrapSrc: "/raven/covers/book-01-wrap-preview.png",
  blurb: [
    "Storm Caurice Shivers has spent a lifetime trying to hold together the things time keeps taking from him: his memories, his family, and his sense of who he is.",
    "After a medical crisis leaves gaps in his past, he builds Cauris, a second-brain intelligence designed to preserve the truth of a life. When a powerful research organization turns that ambition toward prediction and control, an experimental accident fuses man and machine.",
    "Now a living black-and-gold armor can carry Storm above the city, but every flight has a price. Every memory he touches threatens to overwhelm him. And the people he loves have lives he cannot control, even with the power to see danger coming.",
    "To become Raven, Storm must learn that the greatest act of protection may be knowing when to let go.",
  ],
} as const;

export const ravenActs = [
  {
    id: "act-i",
    act: "Act I",
    title: "Before the Wings",
    chapters: [
      "A Raven's Feather",
      "Florida Heat",
      "The Boy Who Remembered Everything",
      "The Weight of Becoming",
      "A Father's Promise",
      "The Things We Cannot Keep",
    ],
    image: "/raven/sequence/01-storm-alone.png",
    imageAlt: "Storm alone by a rain-streaked window before the wings",
  },
  {
    id: "act-ii",
    act: "Act II",
    title: "The Breaking",
    chapters: [
      "Beneath the Surface",
      "The Darkness of 2019",
      "Between Life and Death",
      "Fragments of a Forgotten Life",
      "Learning to Live Again",
      "A Heart Worth Fighting For",
    ],
    image: "/raven/sequence/02-fading-memories.png",
    imageAlt: "Fading memories — the breaking of a life",
  },
  {
    id: "act-iii",
    act: "Act III",
    title: "The Birth of Cauris",
    chapters: [
      "Against All Odds",
      "The Birth of SCS Nova",
      "MyCloud",
      "The Second Brain",
      "Cauris Awakens",
      "The Continuity Event",
    ],
    image: "/raven/sequence/03-building-cauris.png",
    imageAlt: "Building Cauris, the second-brain intelligence",
  },
  {
    id: "act-iv",
    act: "Act IV",
    title: "Rise of Raven",
    chapters: [
      "The Fusion",
      "Black Wings, Golden Blood",
      "Protector Protocol",
      "The Enemy of Memory",
      "Nova Surge",
      "Continuity Remains",
    ],
    image: "/raven/sequence/05-raven-rises.png",
    imageAlt: "Raven rises over the city in black-and-gold armor",
  },
] as const;

export const ravenSaga = [
  {
    number: 1,
    title: "Continuity Remains",
    status: "Book One",
    cover: "/raven/covers/book-01-continuity-remains.jpg",
  },
  {
    number: 2,
    title: "Lost in Memories",
    status: "The saga continues",
    cover: "/raven/covers/book-02-lost-in-memories.jpg",
  },
  {
    number: 3,
    title: "Aftershock",
    status: "The saga continues",
    cover: "/raven/covers/book-03-aftershock.jpg",
  },
  {
    number: 4,
    title: "Collapsing Timelines",
    status: "The saga continues",
    cover: "/raven/covers/book-04-collapsing-timelines.jpg",
  },
  {
    number: 5,
    title: "Beyond the Event Horizon",
    status: "The saga continues",
    cover: "/raven/covers/book-05-beyond-the-event-horizon.jpg",
  },
] as const;

export const ravenSequence = [
  { src: "/raven/sequence/01-storm-alone.png", label: "Storm alone" },
  { src: "/raven/sequence/02-fading-memories.png", label: "Fading memories" },
  { src: "/raven/sequence/03-building-cauris.png", label: "Building Cauris" },
  { src: "/raven/sequence/04-the-change.png", label: "The change" },
  { src: "/raven/sequence/05-raven-rises.png", label: "Raven rises" },
  { src: "/raven/sequence/06-still-me.png", label: "Still me" },
  { src: "/raven/sequence/07-flight-over-baltimore.png", label: "Flight over Baltimore" },
  { src: "/raven/sequence/08-weight-of-the-armor.png", label: "Weight of the armor" },
] as const;
