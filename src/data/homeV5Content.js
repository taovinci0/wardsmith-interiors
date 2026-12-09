/**
 * Homepage v5 — Seb's rebrand (Ward-Smith Kitchens & Home), built from the
 * client-approved prototype (Dec 2026). Bracketed copy is still owed by Seb:
 * keep the [brackets] until he supplies it, per the agreed handoff.
 */

const img = (name) => `/images/home-v5/${name}`

export const homeV5 = {
  nav: {
    wordmarkUrl: img('wordmark-linen.png'),
    links: [
      { label: 'Kitchens', to: '/kitchens' },
      { label: 'Living Spaces', to: '/living-spaces' },
      { label: 'Projects', to: '/projects' },
      { label: 'Our Approach', to: '/our-approach' },
      { label: 'About', to: '/about-us' },
    ],
  },

  hero: {
    imageUrl: img('hero.jpg'),
    imageAlt: 'Glazed dresser doors in a deep sage paint finish, with hand-forged copper handles',
    eyebrow: 'Bespoke kitchens & fitted furniture · Essex',
    heading: 'Bespoke kitchens, made to be lived with.',
    body: 'Designed around how your household cooks, gathers and gets through the week. Made by our own team at Wicks Manor near Maldon, and fitted by the people who made it.',
    trust: [
      { strong: '5.0', text: ' on Google from 56 reviews' },
      { text: 'Made at Wicks Manor, Maldon' },
      { text: 'Designed, made and fitted by one team' },
      { text: '3-year workmanship guarantee, in writing' },
    ],
    plateCaption: ['[Kitchen name], [Town]', 'Photographed on completion'],
  },

  whatWeMake: {
    label: 'What we make',
    heading: 'Kitchens first, with the whole home in mind.',
    intro: 'Every piece is designed for your house, made in our own workshop and fitted by the people who made it.',
    tiles: [
      {
        to: '/kitchens',
        imageUrl: img('make-kitchens.jpg'),
        imageAlt: 'Sage green Shaker kitchen with brass pendants and open shelving',
        title: 'Kitchens',
        price: '£20,000–£60,000',
        body: 'For the room where the day begins and ends, designed around how you cook, gather and live.',
        linkLabel: 'Explore our kitchens',
      },
      {
        to: '/living-spaces',
        imageUrl: img('make-living-spaces.jpg'),
        imageAlt: 'Bedroom with a built-in panelled headboard wall in deep navy, with reading lights',
        title: 'Living Spaces',
        price: '£5,000–£20,000',
        body: 'Dressing rooms, boot rooms, home offices and media walls: the rooms that keep a busy household running.',
        linkLabel: 'Explore living spaces',
      },
    ],
  },

  story: {
    posterUrl: img('film-poster.jpg'),
    posterAlt: 'Seb Ward-Smith in the Wicks Manor workshop',
    captionLeft: 'Inside the workshop, Wicks Manor, Tolleshunt Major',
    captionRight: 'Silent loop · full film with sound and captions',
    label: 'About Ward-Smith',
    heading: 'The rooms you use most deserve the most thought.',
    paragraphs: [
      'The kitchen is where the day starts and, more often than not, where it ends. Breakfast before the school run. Homework at the island. Friends who never quite make it to the sitting room.',
      'We design for that life first. The cabinetry follows.',
    ],
    linkLabel: 'Meet Seb and the team',
    linkTo: '/about-us',
  },

  portfolio: {
    label: 'Our work',
    heading: 'Recent work, room by room.',
    featuredFallback: {
      imageUrl: img('featured-kitchen.jpg'),
      imageAlt: 'Sage Shaker kitchen corner with three brass pendants over the peninsula',
      caption: 'Featured kitchen · [Town], Essex',
      title: '[Project name]',
    },
    needed: "[One sentence about the household and what wasn't working.]",
    made: '[One sentence on the design and what changed for them.]',
    trio: [
      {
        imageUrl: img('trio-media-wall.jpg'),
        imageAlt: 'Deep blue built-in drinks cabinet with open shelving',
        caption: 'Media wall · [Town]',
        title: '[Project name]',
      },
      {
        imageUrl: img('trio-bedroom.jpg'),
        imageAlt: 'Bedroom with a navy panelled wall, oak headboard and brass wall lights',
        imagePosition: '50% 62%',
        caption: 'Bedroom · [Town]',
        title: '[Project name]',
      },
      {
        imageUrl: null, // drawn "photograph to come" box until Seb supplies it
        placeholder: '[Boot room photograph to come]',
        caption: 'Boot room · [Town]',
        title: '[Project name]',
      },
    ],
  },

  standard: {
    monogramUrl: img('ws-monogram-linen.png'),
    label: 'Why Ward-Smith',
    heading: 'The standard we keep at home.',
    body: "One question sits behind every recommendation we make: would we have it in our own home? It decides the materials we suggest, the details we won't skip, and how we look after your house while we're working in it.",
    subheading: 'Six commitments we make on every project.',
    commitments: [
      { title: 'Designed at your table', body: 'We come to you, see the house and hear how you live before anything is drawn.' },
      { title: 'A clear, itemised proposal', body: "You'll know exactly what's included, and what it costs, before you commit to anything." },
      { title: 'One person, start to finish', body: 'The person who designs your kitchen stays with your project until the final fit.' },
      { title: 'Made by our own team', body: 'Every piece is made in our workshop at Wicks Manor, near Maldon.' },
      { title: 'Fitted by the people who made it', body: 'The makers install what they built, so nothing is lost between workshop and home.' },
      { title: 'Your home, respected', body: 'Floors and surfaces protected, and the house left tidy at the end of every working day.' },
    ],
  },

  guarantee: {
    label: 'We stand by our work',
    heading: 'If we made it, we stand behind it.',
    srPrefix: 'A 3-year guarantee: ',
    body: "Everything we make at Wicks Manor is guaranteed for three years' workmanship. If something we made isn't right, we come back and put it right.",
    covers: 'Covers: workmanship on joinery, doors, drawers and fittings',
    materials: "Materials: covered by their manufacturers' own guarantees",
    linkLabel: 'Read the guarantee in full',
    linkTo: '/terms-of-business',
  },

  stories: {
    label: 'Client stories',
    heading: 'In their words.',
    intro: 'Homeowners across Essex on what it was really like to work with us.',
    scrollHint: 'Scroll for more stories →',
    cards: [
      {
        id: 'steven',
        name: 'Steven',
        town: 'Billericay',
        posterUrl: img('story-steven.jpg'),
        posterAlt: 'Steven, a homeowner in Billericay, talking to camera',
        videoUrl: 'https://youtube.com/shorts/BGBzn6xJRgw',
        quote: "[Pull quote from Steven's film, 8–15 words.]",
        made: '[What we made]',
      },
      {
        id: 'james',
        name: 'James',
        town: 'Witham',
        posterUrl: img('story-james.jpg'),
        posterAlt: 'James, a homeowner in Witham, talking to camera',
        videoUrl: 'https://youtube.com/shorts/g2uby_DMxl4',
        quote: "[Pull quote from James's film, 8–15 words.]",
        made: '[What we made]',
      },
      {
        id: 'jordan',
        name: 'Jordan',
        town: 'Epping',
        posterUrl: img('story-jordan.jpg'),
        posterAlt: 'Jordan, a homeowner in Epping, talking to camera',
        videoUrl: 'https://www.youtube.com/shorts/xeYRpy2_W3A',
        quote: "[Pull quote from Jordan's film, 8–15 words.]",
        made: '[What we made]',
      },
      {
        id: 'sarah',
        name: 'Sarah',
        town: 'Great Dunmow',
        posterUrl: img('story-sarah.jpg'),
        posterAlt: 'Sarah, a homeowner in Great Dunmow, talking to camera',
        videoUrl: 'https://youtube.com/shorts/pe9wdi1qcFk',
        quote: "[Pull quote from Sarah's film, 8–15 words.]",
        made: '[What we made]',
      },
    ],
    googleLine: 'on Google · 56 reviews from homeowners across Essex',
    reviewsUrl: 'https://www.google.com/search?q=Ward-Smith+Interiors+Maldon+reviews',
  },

  tellUs: {
    heading: 'Tell us about your home.',
    body: "Whether you have plans drawn up or simply a sense that a room isn't working, the first step is a conversation. Book a complimentary 20-minute call to talk through your ideas, your house and your budget. No obligation and no pressure.",
    approachLine: 'Wondering what happens after we talk?',
    approachLabel: 'See our approach',
    replyLine: 'We aim to reply within 24 hours.',
    figure: '20',
    figureTitle: 'Minutes, on the phone',
    figureCaption: 'Complimentary, at a time that suits you',
  },

  trade: {
    label: 'Trade & partners',
    heading: 'Are you an interior designer or property developer?',
    body: "We'd be glad to hear about your projects. Drop us an email and we'll be in touch.",
    email: 'hello@wardsmithinteriors.co.uk',
  },

  footer: {
    wordmarkUrl: img('wordmark-linen.png'),
    slogan: 'Made to be lived with.',
    description: 'Bespoke kitchens and fitted furniture, designed at your table, made at Wicks Manor near Maldon and fitted by the people who made them.',
    address: ['Wicks Manor, Tolleshunt Major', 'Maldon CM9 8JU'],
    phone: '07481 342 382',
    email: 'hello@wardsmithinteriors.co.uk',
    towns: 'Covering Essex: Chelmsford, Maldon, Witham, Billericay, Epping and Great Dunmow.',
    legal: 'Ward-Smith Kitchens & Home is a trading name of Ward-Smith Interiors Ltd · © 2026',
  },
}
