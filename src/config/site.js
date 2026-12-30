export const SITE = {
  name: "The Tattoo House",
  tagline: "Bundaberg's Premier Appointment-Only Tattoo & Piercing Studio — Mobile Australia-Wide",
  domain: "thetattoohouse.com.au",
  url: "https://thetattoohouse.com.au",
  siteUrl: "https://thetattoohouse.com.au",
  logo: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg",
  email: "booking@thetattoohouse.com.au",
  contactemail: "booking@thetattoohouse.com.au",
  orderemail: "booking@thetattoohouse.com.au",
  bookingemail: "booking@thetattoohouse.com.au",
  phone: "0489 980 653",
  address: "75 Bourbong St, Bundaberg, QLD, Australia, 4670",
  abn: "60 956 129 090",
  abnUrl: "https://abr.business.gov.au/ABN/View?abn=60956129090",
  country: "Australia",
  currency: {
    code: "AUD",
    symbol: "$",
    locale: "en-AU"
  },
  gstIncluded: true,
  hours: "Appointment Only (Studio Hours: Mon, Tue, Thu, Fri 9:30 AM - 2:30 PM)",
  bookingDeposit: 300,
  whatsapp: "61489980653",
  tawkId: "default",
  foundingYear: "2022",
  rating: 4.9,
  reviewCount: 425,
  reply: {
    brand: {
      primary: "#F5C542",
      headerDark: "#0B0C10"
    },
    currency: {
      code: "AUD",
      symbol: "$",
      locale: "en-AU"
    },
    orderPrefix: "TTH-",
    headerTagline: "The Tattoo House Bundaberg & Mobile Australia-Wide",
    dispatchLogisticsLine: "Appointment requests reviewed within 24–48 hours",
    paymentMethods: [
      { id: "bank", label: "Bank Transfer (OSKO) / PayID", opening: "Please use your Booking Reference when transferring funds." },
      { id: "crypto", label: "Crypto Payment (10% Discount)", opening: "Send exact crypto equivalent to our secure wallet address." },
      { id: "cash", label: "In-Studio Cash / Card", opening: "Pay upon arrival at 75 Bourbong St, Bundaberg QLD." }
    ]
  }
};

// Real bookings and closures only. These dates show as "Booked / Unavailable" on /booking/.
// Example: '2027-02-15': true
export const BOOKED_DATES = {};

export const GIFT_VOUCHER_AMOUNTS = [300, 500, 1000];

export const ARTISTS = [
  {
    id: "sami-grace-atkins",
    name: "Sami Grace Atkins",
    slug: "sami-grace-atkins-fine-line-tattoo-artist",
    role: "Lead Artist & Owner",
    bio: "Specializing in fine line micro-tattoos, stunning black & grey realism, and delicate illustrative work with over 8 years of professional tattooing experience.",
    specialties: ["Fine Line & Micro-Tattoos", "Black & Grey Realism", "Illustrative & Floral"],
    rate: 200,
    status: "open",
    image: "/images/sami-grace-atkins-fine-line-tattoo-artist.webp",
    imageAlt: "Sami Grace Atkins, fine line tattoo artist, at work in the studio"
  },
  {
    id: "mikaela-atkins",
    name: "Mikaela Atkins",
    slug: "mikaela-atkins-realism-tattoo-artist",
    role: "Senior Resident Artist",
    bio: "Master of colour realism, neotraditional masterpieces, and vibrant Japanese fusion designs with meticulous attention to detail.",
    specialties: ["Colour Realism & Neotraditional", "Japanese Fusion", "Custom Colour Work"],
    rate: 190,
    status: "open",
    image: "/images/mikaela-atkins-realism-tattoo-artist.webp",
    imageAlt: "Mikaela Atkins, realism tattoo artist, outdoors in sunglasses"
  },
  {
    id: "shannon-cooney",
    name: "Shannon Cooney",
    slug: "shannon-cooney-piercers-near-me",
    role: "Resident Artist & Body Piercer",
    bio: "Exceptional talent in American traditional, blackwork dotwork, seamless cover-up transitions, and professional body piercing.",
    specialties: ["American Traditional", "Blackwork & Dotwork", "Cover-Ups & Professional Piercing"],
    rate: 180,
    status: "open",
    image: "/images/shannon-cooney-piercers-near-me.webp",
    imageAlt: "Portrait of Shannon Cooney, for anyone comparing piercers near me in Bundaberg"
  }
];

export const TATTOO_SERVICES = [
  { id: "black-grey-realism", name: "Black & Grey Realism / Portrait", desc: "Lifelike portraits, statues, and cinematic shadow work.", priceFrom: 600, duration: "Full/Half Day", bullets: ["Photorealistic accuracy", "Custom cinematic shading", "Seamless blending"], category: "Tattoo" },
  { id: "fine-line", name: "Fine Line & Micro-Tattoos", desc: "Delicate, single-needle or fine grouping tattoos with crisp precision.", priceFrom: 150, duration: "1-2 hrs", bullets: ["Ultra-fine precision needles", "Delicate botanical & script", "Quick healing timeline"], category: "Tattoo" },
  { id: "custom-design", name: "Custom Tattoo Design & Illustration", desc: "Standalone bespoke conceptual design tailored specifically to your vision.", priceFrom: 250, duration: "Consultation", bullets: ["Original hand-drawn concepts", "Direct artist collaboration", "Tailored to your body flow"], category: "Tattoo" },
  { id: "colour-realism", name: "Colour Realism & Neotraditional", desc: "Vibrant hues, bold lines, and timeless illustrative compositions.", priceFrom: 600, duration: "Full/Half Day", bullets: ["High saturation pigments", "Rich dimensional contrast", "Timeless neotraditional lines"], category: "Tattoo" },
  { id: "american-traditional", name: "American Traditional", desc: "Bold black outlines, high contrast solids, and classic timeless flash.", priceFrom: 200, duration: "1-3 hrs", bullets: ["Iconic bold outlines", "Aged longevity solids", "Classic Americana flash"], category: "Tattoo" },
  { id: "japanese-irezumi", name: "Japanese Traditional / Irezumi", desc: "Sleeves and backpieces featuring dragons, koi, cherry blossoms, and waves.", priceFrom: 1200, duration: "Full Day", bullets: ["Traditional background wind/waves", "Authentic mythological motifs", "Full body flow composition"], category: "Tattoo" },
  { id: "blackwork-geometric", name: "Blackwork / Dotwork / Geometric", desc: "Mandalas, sacred geometry, heavy black whipshading, and blackout.", priceFrom: 350, duration: "2-4 hrs", bullets: ["Immaculate dotwork symmetry", "Heavy black packing", "Sacred geometry patterns"], category: "Tattoo" },
  { id: "tribal-cultural", name: "Tribal & Cultural Artistry", desc: "Honoring traditional cultural motifs with respectful, authentic execution.", priceFrom: 550, duration: "3-5 hrs", bullets: ["Authentic heritage patterns", "Bold solid black work", "Body contour alignment"], category: "Tattoo" },
  { id: "watercolour-illustrative", name: "Watercolour & Illustrative Art", desc: "Painterly color splashes, sketch lines, and artistic abstracts.", priceFrom: 350, duration: "2-4 hrs", bullets: ["Vibrant pigment splashes", "Creative sketchy linework", "Unique custom painterly flow"], category: "Tattoo" },
  { id: "australiana", name: "Australiana Native Flora & Fauna", desc: "Eucs, banksias, king parrots, and iconic Australian wildlife.", priceFrom: 350, duration: "2-4 hrs", bullets: ["Detailed native botanicals", "Vibrant local wildlife", "Custom eucalyptus framing"], category: "Tattoo" },
  { id: "cover-ups", name: "Cover-Ups & Reworks", desc: "Expert camouflage of old or unwanted tattoos into breathtaking new art.", priceFrom: 350, duration: "Consultation required", bullets: ["Strategic color packing", "Expert distraction shading", "Complete transformation"], category: "Tattoo" },
  { id: "scar-camouflage", name: "Scar Camouflage & Trauma Cover-Ups", desc: "Sensitive, professional ink integration over healed surgical or trauma scars.", priceFrom: 350, duration: "Consultation required", bullets: ["Specialized scar tissue care", "Skin tone blending", "Restoring skin confidence"], category: "Tattoo" },
  { id: "gap-fillers", name: "Gap Fillers & Flow Planning", desc: "Seamless mosaic filler pieces to unify existing tattoo collections.", priceFrom: 180, duration: "1-2 hrs", bullets: ["Connecting standalone pieces", "Complementary framing", "Optimizing negative space"], category: "Tattoo" },
  { id: "full-day-sleeves", name: "Full-Day Sleeves & Large-Scale Flow", desc: "Immersive multi-session large scale body art planning and execution.", priceFrom: 1200, duration: "Full Day", bullets: ["Cohesive multi-session planning", "Maximum endurance pacing", "Bespoke anatomical flow"], category: "Tattoo" },
  { id: "cosmetic-pmu", name: "Cosmetic Tattooing & PMU", desc: "Microblading, lip blush, and powder brow enhancements.", priceFrom: 550, duration: "2-3 hrs", bullets: ["Natural hair-stroke precision", "Long-lasting pigment retention", "Custom facial symmetry mapping"], category: "Tattoo" },
  { id: "touch-ups", name: "Tattoo Touch-Ups & Refresh", desc: "Refreshing healed tattoos with crisp linework and colour touch-ups.", priceFrom: 120, duration: "1 hr", bullets: ["Line crispness restoration", "Colour vibrancy boost", "Expert healing review"], category: "Tattoo" },
  { id: "flash-days", name: "Flash Days", desc: "Pre-drawn collector flash sheets ready to claim by appointment.", priceFrom: 180, duration: "By appointment", bullets: ["Exclusive pre-drawn sheets", "One-off collector designs", "Fast-track appointment slots"], category: "Tattoo" }
];

export const PIERCING_SERVICES = [
  { id: "ear-lobe", name: "Ear Lobe Piercing (Single / Pair)", desc: "Classic precision ear lobe piercing with standard surgical steel jewellery included.", priceFrom: 45, duration: "25 mins", bullets: ["Titanium & 14k gold upgrades", "Sterile single-use needles", "Gentle aftercare guidance"], category: "Piercing" },
  { id: "helix-cartilage", name: "Helix & Cartilage Piercing", desc: "Upper ear cartilage piercing with a surgical steel stud or ring.", priceFrom: 45, duration: "30 mins", bullets: ["Precision angle mapping", "Custom post sizing", "Minimal swelling protocols"], category: "Piercing" },
  { id: "conch-piercing", name: "Conch Piercing (Inner / Outer)", desc: "Inner or outer conch cartilage piercing with a secure surgical steel labret.", priceFrom: 45, duration: "30 mins", bullets: ["Secure labret fitting", "Optimal healing clearance", "Professional alignment"], category: "Piercing" },
  { id: "daith-piercing", name: "Daith Piercing", desc: "Snug inner cartilage fold piercing tailored with captive bead ring.", priceFrom: 45, duration: "30 mins", bullets: ["Expert fold navigation", "Anatomical custom sizing", "Premium ring options"], category: "Piercing" },
  { id: "tragus-piercing", name: "Tragus Piercing", desc: "Small tragus cartilage piercing with precision placement.", priceFrom: 45, duration: "30 mins", bullets: ["Delicate cartilage care", "Titanium upgrades available", "Snug flush fit"], category: "Piercing" },
  { id: "industrial-piercing", name: "Industrial / Scaffolding Piercing", desc: "Straight barbell connecting two distinct cartilage piercings.", priceFrom: 65, duration: "40 mins", bullets: ["Dual alignment accuracy", "Custom industrial bar sizing", "Advanced healing tips"], category: "Piercing" },
  { id: "rook-snug", name: "Rook & Snug Piercing", desc: "Advanced ear ridge cartilage piercings.", priceFrom: 45, duration: "30 mins", bullets: ["Specialized ridge technique", "Curved barbell styling", "Expert supervision"], category: "Piercing" },
  { id: "septum-piercing", name: "Septum Piercing", desc: "Precise sweet-spot nasal septum piercing with a surgical steel circular barbell.", priceFrom: 45, duration: "30 mins", bullets: ["Sweet spot accuracy", "Concealable retainers available", "Quick clamp-free method"], category: "Piercing" },
  { id: "nostril-piercing", name: "Nostril Piercing (Single / Double)", desc: "Classic nose piercing with nostril screw or threadless labret.", priceFrom: 45, duration: "25 mins", bullets: ["Flattering facial placement", "Secure threadless backing", "Easy healing profile"], category: "Piercing" },
  { id: "eyebrow-bridge", name: "Eyebrow & Bridge Piercing", desc: "Surface and facial bridge piercings with curved or straight barbells.", priceFrom: 45, duration: "30 mins", bullets: ["Curved barbell stability", "Precise depth measurement", "Modern facial aesthetics"], category: "Piercing" },
  { id: "lip-monroe-medusa", name: "Lip, Monroe, Medusa & Labret", desc: "Oral cavity and lip perimeter piercings with surgical steel backing.", priceFrom: 45, duration: "30 mins", bullets: ["Teeth & gum safe backing", "Custom post length", "Swelling allowance sizing"], category: "Piercing" },
  { id: "tongue-piercing", name: "Tongue Piercing", desc: "Professional sterile tongue piercing with a surgical steel barbell.", priceFrom: 45, duration: "30 mins", bullets: ["Safe nerve-free placement", "Downsizing timeline plan", "Hydration & food guide"], category: "Piercing" },
  { id: "navel-piercing", name: "Navel / Belly Button Piercing", desc: "Standard or floating navel piercing with a surgical steel curved barbell.", priceFrom: 45, duration: "30 mins", bullets: ["Anatomical belly fold assessment", "Titanium upgrade available", "Snag-free positioning"], category: "Piercing" },
  { id: "surface-dermal", name: "Microdermal & Surface Piercing", desc: "Single-point microdermal anchors and surface bars placed expertly.", priceFrom: 80, duration: "40 mins", bullets: ["Titanium upgrades available", "Multi-placement versatility", "Secure punch technique"], category: "Piercing" },
  { id: "nipple-piercing", name: "Nipple Piercing (Single / Pair)", desc: "Professional, secure body piercing with surgical steel barbells.", priceFrom: 55, duration: "35 mins", bullets: ["Private sterile procedure suite", "Exact parallel alignment", "Titanium upgrades available"], category: "Piercing" },
  { id: "jewellery-styling-downsizing", name: "Jewellery Styling & Downsizing", desc: "Professional fitting and upgrading to ASTM F136 implant-grade titanium.", priceFrom: 40, duration: "20 mins", bullets: ["Post downsizing for healing", "Anodized titanium colors", "Luxury threadless tops"], category: "Piercing" }
];

export const SERVICES = [...TATTOO_SERVICES, ...PIERCING_SERVICES];

export const TOUR_DATES = [
  { id: 1, city: "Brisbane, QLD", dates: "Feb 12 – Feb 15, 2027", start: "2027-02-12", end: "2027-02-15", venue: "Fortitude Valley Guest Studio", status: "Booking Open" },
  { id: 2, city: "Gold Coast, QLD", dates: "Mar 05 – Mar 08, 2027", start: "2027-03-05", end: "2027-03-08", venue: "Burleigh Heads Private Suite", status: "Booking Open" },
  { id: 3, city: "Sunshine Coast, QLD", dates: "Mar 19 – Mar 22, 2027", start: "2027-03-19", end: "2027-03-22", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 4, city: "Sydney, NSW", dates: "Apr 18 – Apr 22, 2027", start: "2027-04-18", end: "2027-04-22", venue: "Surry Hills Pop-Up Studio", status: "Limited Slots" },
  { id: 5, city: "Melbourne, VIC", dates: "May 10 – May 14, 2027", start: "2027-05-10", end: "2027-05-14", venue: "Collingwood Resident Loft", status: "Waiting List" },
  { id: 6, city: "Canberra, ACT", dates: "Jun 04 – Jun 07, 2027", start: "2027-06-04", end: "2027-06-07", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 7, city: "Adelaide, SA", dates: "Jun 18 – Jun 21, 2027", start: "2027-06-18", end: "2027-06-21", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 8, city: "Cairns, QLD", dates: "Jul 16 – Jul 19, 2027", start: "2027-07-16", end: "2027-07-19", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 9, city: "Townsville, QLD", dates: "Jul 23 – Jul 26, 2027", start: "2027-07-23", end: "2027-07-26", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 10, city: "Darwin, NT", dates: "Aug 13 – Aug 16, 2027", start: "2027-08-13", end: "2027-08-16", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 11, city: "Perth, WA", dates: "Sep 10 – Sep 14, 2027", start: "2027-09-10", end: "2027-09-14", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 12, city: "Hobart, TAS", dates: "Oct 08 – Oct 11, 2027", start: "2027-10-08", end: "2027-10-11", venue: "Confirmed with your booking", status: "Taking Requests" },
  { id: 13, city: "Newcastle, NSW", dates: "Nov 05 – Nov 08, 2027", start: "2027-11-05", end: "2027-11-08", venue: "Confirmed with your booking", status: "Taking Requests" }
];

// Photos of studio work. Add an optional artist: "Name" to any entry to credit it and show it on that artist's page.
// Portfolio category → the service page its photos link to.
export const WORK_CATEGORY_PAGES = {
  Realism: 'realism-tattoo',
  'Fine Line': 'fine-line-tattoos',
  Japanese: 'japanese-tattoo-artist',
  Colour: 'colour-tattoo',
  Traditional: 'american-traditional-tattoo-artists',
  Illustrative: 'illustrative-tattoo',
  Ornamental: 'custom-tattoo-artist',
  Lettering: 'script-tattoo',
};

export const WORK_GALLERY = [
  { id: 1, title: "Greek Warrior & Temple", category: "Realism", image: "/images/black-and-grey-realism-tattoos-greek-warrior-temple.webp", alt: "Black and grey tattoo of a Greek warrior and temple" },
  { id: 3, title: "Floral Back & Ornament", category: "Fine Line", image: "/images/fine-line-realism-tattoo-floral-shoulder-back.webp", alt: "Fine line flowers and ornamental motifs across the back and shoulder" },
  { id: 4, title: "Graffiti-Style Name", category: "Lettering", image: "/images/script-tattoo-graffiti-name-lettering.webp", alt: "Graffiti-style lettering tattoo with bold shaded letters" },
  { id: 5, title: "Flaming Eight Ball & Barbed Wire", category: "Traditional", image: "/images/tattoo-flaming-eight-ball.webp", alt: "Black and grey tattoo of a flaming eight ball wrapped in barbed wire" },
  { id: 6, title: "Cartoon Bee", category: "Colour", image: "/images/tattoo-cartoon-bee-colour.webp", alt: "Colour cartoon bee tattoo" },
  { id: 7, title: "Sword & Castle", category: "Illustrative", image: "/images/tattoo-sword-and-castle.webp", alt: "Illustrative black and grey tattoo of a sword and castle" },
  { id: 8, title: "Wrist Stars", category: "Fine Line", image: "/images/tattoo-fine-line-wrist-stars.webp", alt: "Small fine line star tattoos on a wrist" },
  { id: 9, title: "Chrysanthemum Sleeve", category: "Japanese", image: "/images/oriental-tattoo-chrysanthemum-sleeve.webp", alt: "Japanese-style chrysanthemum sleeve tattoo" },
  { id: 10, title: "Eye & Filigree", category: "Realism", image: "/images/tattoo-realistic-eye-filigree.webp", alt: "Realistic eye tattoo framed with ornamental filigree" },
  { id: 11, title: "Butterflies & Blossoms", category: "Fine Line", image: "/images/micro-realism-tattoo-butterflies-blossoms.webp", alt: "Three detailed butterflies with blossoms tattoo" },
  { id: 12, title: "Guardian Hand Pieces", category: "Japanese", image: "/images/japanese-tattoo-artist-guardian-hands.webp", alt: "Colour Japanese-style guardian mask tattoos across both hands" },
  { id: 13, title: "Birth Flower Bouquet", category: "Lettering", image: "/images/tattoo-birth-flower-bouquet.webp", alt: "Fine line birth flower bouquet tattoo with script lettering" },
  { id: 14, title: "Roses & Lilies", category: "Illustrative", image: "/images/cover-up-tattoo-artist-rose-lily-upper-arm.webp", alt: "Black and grey roses and lilies tattoo on an upper arm" },
  { id: 15, title: "Shoulder Blade Lily", category: "Fine Line", image: "/images/fine-line-tattoos-shoulder-blade-lily.webp", alt: "Fine line lily tattoo on a shoulder blade" },
  { id: 16, title: "Thigh Roses", category: "Illustrative", image: "/images/tattoo-thigh-roses.webp", alt: "Black and grey rose tattoo on a thigh" },
  { id: 17, title: "Snake & Dagger", category: "Illustrative", image: "/images/illustrative-tattoo-snake-dagger.webp", alt: "Black and grey tattoo of a snake wrapped around a dagger" },
  { id: 18, title: "Fairy Doll Face", category: "Illustrative", image: "/images/anime-tattoo-studios-near-me-fairy-doll-portrait.webp", alt: "Tattoo of a wide-eyed fairy doll face" },
  { id: 19, title: "Memorial Anchor & Poppy", category: "Traditional", image: "/images/tattoo-memorial-anchor-and-poppy.webp", alt: "Traditional memorial anchor tattoo with a red poppy and banner" },
  { id: 20, title: "Strawberries & Flowers", category: "Colour", image: "/images/colour-tattoo-strawberries-flowers.webp", alt: "Traditional colour tattoo of strawberries and flowers" },
  { id: 21, title: "Two-Headed Snake", category: "Traditional", image: "/images/american-traditional-tattoo-artists-two-headed-snake.webp", alt: "Traditional tattoo of a two-headed snake" },
  { id: 22, title: "Reaper & Crystal Ball", category: "Illustrative", image: "/images/tattoo-reaper-crystal-ball.webp", alt: "Grim reaper holding a crystal ball with red flames tattoo" },
  { id: 23, title: "Bearded God Sleeve", category: "Realism", image: "/images/realism-tattoo-bearded-god-sleeve.webp", alt: "Black and grey realism sleeve of a bearded god" },
  { id: 30, title: "Moonlit Sleeve", category: "Realism", image: "/images/tattoo-moonlit-realism-sleeve.webp", alt: "Full black and grey realism sleeve with a woman and the moon" },
  { id: 31, title: "Ornamental Upper Back", category: "Ornamental", image: "/images/custom-tattoo-artist-ornamental-upper-back.webp", alt: "Symmetrical ornamental tattoo across the upper back" },
  { id: 32, title: "Silhouette & Script", category: "Lettering", image: "/images/tattoo-family-silhouette-script.webp", alt: "Child silhouette tattoo with script lettering" },
  { id: 33, title: "Dotwork Star Necklace", category: "Fine Line", image: "/images/tattoo-dotwork-star-necklace.webp", alt: "Fine dotted star necklace tattoo across the chest" },
  { id: 34, title: "Floral Filigree Back", category: "Ornamental", image: "/images/tattoo-floral-filigree-back.webp", alt: "Floral and filigree tattoo across a back" },
  { id: 35, title: "Dragon & Woman", category: "Realism", image: "/images/tattoo-dragon-and-woman.webp", alt: "Black and grey realism tattoo of a woman with a dragon" },
  { id: 36, title: "Crescent Sun", category: "Ornamental", image: "/images/tattoo-crescent-sun-ornament.webp", alt: "Ornamental crescent and sun tattoo" },
  { id: 37, title: "Forest Portrait", category: "Realism", image: "/images/portrait-tattoos-forest.webp", alt: "Black and grey realism tattoo of a woman’s face blended into a forest" },
  { id: 38, title: "Horror Film Faces", category: "Realism", image: "/images/tattoo-horror-film-faces.webp", alt: "Black and grey tattoo of horror film faces" },
  { id: 100, title: "Roaring Big Cat", category: "Realism", image: "/images/tattoo-roaring-tiger.webp", alt: "Black and grey realism tattoo of a roaring big cat with a clock and date", artist: "Sami Grace Atkins" },
  { id: 101, title: "Dotwork Mandala", category: "Ornamental", image: "/images/tattoo-forearm-mandala.webp", alt: "Dotwork mandala tattoo wrapping an arm" },
  { id: 102, title: "Glitch Cat", category: "Illustrative", image: "/images/tattoo-glitch-cat.webp", alt: "Black and grey tattoo of a cat face with a distorted glitch effect and computer text" },
  { id: 103, title: "Wolf & Landscape Sleeve", category: "Realism", image: "/images/tattoo-wolf-landscape-sleeve.webp", alt: "Black and grey realism sleeve with a wolf and landscape", artist: "Sami Grace Atkins" },
  { id: 104, title: "Sacred Heart", category: "Traditional", image: "/images/tattoo-sacred-heart.webp", alt: "Black sacred heart tattoo with flames on a lower leg" },
  { id: 105, title: "Mandala & Florals", category: "Ornamental", image: "/images/tattoo-chest-mandala-florals.webp", alt: "Dotwork mandala and flower tattoo across a chest and shoulders" },
  { id: 106, title: "Spider Web & Mask", category: "Traditional", image: "/images/tattoo-spider-web-leg.webp", alt: "Spider web, spider and horned mask tattoo down a lower leg" },
  { id: 107, title: "Spiked Flail", category: "Traditional", image: "/images/tattoo-traditional-flail.webp", alt: "Traditional tattoo of a spiked flail with a chain and red details" },
  { id: 108, title: "Full Torso Mandala", category: "Ornamental", image: "/images/tattoo-mandala-torso.webp", alt: "Large symmetrical mandala tattoo across a chest and stomach" },
  { id: 109, title: "Hannya & Dragon", category: "Japanese", image: "/images/tattoo-hannya-and-dragon.webp", alt: "Large Japanese-style hannya mask and dragon tattoo" },
  { id: 110, title: "Kitsune Mask", category: "Japanese", image: "/images/tattoo-kitsune-mask.webp", alt: "Colour kitsune fox mask tattoo with blossoms and red tassels" },
  { id: 111, title: "Ornamental Leg Piece", category: "Ornamental", image: "/images/tattoo-ornamental-leg.webp", alt: "Ornamental dotwork and flower tattoo on a leg" },
  { id: 112, title: "Neck & Shoulder Mandala", category: "Ornamental", image: "/images/tattoo-neck-and-back-mandala.webp", alt: "Mandala tattoo across the back of a head, neck and shoulders" },
  { id: 113, title: "Moth & Florals Hand", category: "Illustrative", image: "/images/tattoo-hand-moth-florals.webp", alt: "Moth and flower tattoo covering a hand and fingers" },
  { id: 114, title: "Rainbow Dinosaur", category: "Colour", image: "/images/tattoo-rainbow-dinosaur.webp", alt: "Rainbow dinosaur tattoo surrounded by planets and stars" },
  { id: 115, title: "Owl Back Piece", category: "Ornamental", image: "/images/tattoo-owl-back-piece.webp", alt: "Full back tattoo of an owl with patterned wings and orange eyes" },
  { id: 116, title: "Carnations & Name", category: "Colour", image: "/images/tattoo-carnations-and-name.webp", alt: "Pink carnation tattoo with a script name as the stem" },
  { id: 117, title: "Fine Script Phrase", category: "Lettering", image: "/images/tattoo-script-phrase.webp", alt: "Fine script phrase tattoo on an inner arm" },
  { id: 118, title: "Peonies & Blue Butterfly", category: "Colour", image: "/images/tattoo-peonies-and-blue-butterfly.webp", alt: "Black and grey peonies with a blue butterfly on a shoulder" },
  { id: 119, title: "Sword & Books", category: "Fine Line", image: "/images/tattoo-sword-and-books.webp", alt: "Fine line tattoo of a sword through a stack of books" },
  { id: 120, title: "Rosary Cross", category: "Illustrative", image: "/images/tattoo-rosary-cross.webp", alt: "Rosary and cross tattoo on a wrist and hand" },
  { id: 121, title: "Butterflies & Leaves", category: "Fine Line", image: "/images/tattoo-butterflies-and-leaves.webp", alt: "Fine line butterflies and leaves tattoo along a forearm" },
  { id: 122, title: "Trailing Florals", category: "Fine Line", image: "/images/tattoo-trailing-florals.webp", alt: "Fine line tattoo of flowers and beads down a forearm" },
  { id: 123, title: "Moon & Florals", category: "Fine Line", image: "/images/tattoo-moon-and-florals-back.webp", alt: "Fine line crescent moon and flower tattoo between shoulder blades" },
  { id: 124, title: "Ribcage & Sword", category: "Illustrative", image: "/images/tattoo-ribcage-sword.webp", alt: "Tattoo of a sword through a ribcage with a red heart and blackletter text" },
  { id: 125, title: "Hummingbird", category: "Fine Line", image: "/images/tattoo-hummingbird.webp", alt: "Fine line hummingbird tattoo on the back of an arm" },
  { id: 126, title: "Motorcycle & Blooms", category: "Realism", image: "/images/tattoo-motorcycle-and-blooms.webp", alt: "Black and grey realism tattoo of a woman on a motorcycle beneath flowers", artist: "Sami Grace Atkins" },
  { id: 127, title: "Wolf Portrait", category: "Realism", image: "/images/tattoo-wolf-portrait.webp", alt: "Realistic wolf portrait tattoo", artist: "Sami Grace Atkins" },
  { id: 128, title: "Ornamental Rose", category: "Ornamental", image: "/images/tattoo-ornamental-rose.webp", alt: "Black and grey rose tattoo in an ornamental frame on a forearm", artist: "Sami Grace Atkins" },
  { id: 129, title: "Initial Behind the Ear", category: "Lettering", image: "/images/tattoo-initial-behind-ear.webp", alt: "Small letter H tattoo behind an ear" },
  { id: 130, title: "Snake & Pink Flowers", category: "Colour", image: "/images/tattoo-snake-and-pink-flowers.webp", alt: "Snake tattoo winding through pink flowers on a forearm" },
  { id: 131, title: "Bold Black Rose", category: "Traditional", image: "/images/tattoo-bold-black-rose.webp", alt: "Bold black traditional rose tattoo on a knee" },
  { id: 132, title: "Pocket Watch & Rose", category: "Realism", image: "/images/tattoo-pocket-watch-and-rose.webp", alt: "Black and grey pocket watch and rose tattoo with a name", artist: "Sami Grace Atkins" },
  { id: 133, title: "Stitch & Flowers", category: "Colour", image: "/images/tattoo-stitch-and-flowers.webp", alt: "Colour tattoo of the character Stitch with flowers and family names", artist: "Sami Grace Atkins" },
  { id: 134, title: "Peony Leg Piece", category: "Realism", image: "/images/tattoo-peony-leg-piece.webp", alt: "Black and grey peony tattoo on a leg", artist: "Sami Grace Atkins" },
  { id: 135, title: "Strength Tarot Card", category: "Illustrative", image: "/images/tattoo-strength-tarot-card.webp", alt: "Strength tarot card tattoo with roses and leaves" },
  { id: 136, title: "Time Heals", category: "Lettering", image: "/images/tattoo-time-heals-script.webp", alt: "Script tattoo reading Time Heals on the back of a hand" },
  { id: 137, title: "Eye & Roses", category: "Realism", image: "/images/tattoo-eye-and-roses.webp", alt: "Realistic eye tattoo surrounded by roses and blossoms", artist: "Sami Grace Atkins" },
  { id: 138, title: "Three Names", category: "Lettering", image: "/images/tattoo-three-names-script.webp", alt: "Script tattoo of three names on a forearm" },
  { id: 139, title: "Wolf Headdress", category: "Realism", image: "/images/tattoo-wolf-headdress-woman.webp", alt: "Black and grey realism tattoo of a woman wearing a wolf headdress", artist: "Sami Grace Atkins" },
  { id: 140, title: "Single Stem Rose", category: "Fine Line", image: "/images/tattoo-single-stem-rose.webp", alt: "Black and grey single stem rose tattoo" },
  { id: 141, title: "Baroque Floral Sleeve", category: "Ornamental", image: "/images/tattoo-baroque-floral-sleeve.webp", alt: "Black and grey sleeve tattoo with baroque scrollwork and flowers", artist: "Sami Grace Atkins" },
  { id: 142, title: "Paw Print", category: "Realism", image: "/images/tattoo-paw-print.webp", alt: "Realistic paw print tattoo on a forearm", artist: "Sami Grace Atkins" },
  { id: 143, title: "Horse & Rider", category: "Realism", image: "/images/tattoo-horse-and-rider.webp", alt: "Black and grey tattoo of a rider on a galloping horse", artist: "Sami Grace Atkins" },
  { id: 144, title: "Rose Branch", category: "Illustrative", image: "/images/tattoo-rose-branch.webp", alt: "Black and grey rose branch tattoo with leaves" },
  { id: 145, title: "Norse Wolf Sleeve", category: "Realism", image: "/images/tattoo-norse-wolf-sleeve.webp", alt: "Black and grey sleeve tattoo with a wolf, moon and Norse symbol", artist: "Sami Grace Atkins" },
  { id: 146, title: "Woman & Dragon", category: "Japanese", image: "/images/tattoo-woman-and-dragon.webp", alt: "Bold black tattoo of a woman with a dragon coiled around her hair" },
  { id: 147, title: "Floral Chest Piece", category: "Realism", image: "/images/tattoo-floral-chest-piece.webp", alt: "Black and grey flowers with a crescent and dotted chain across a chest", artist: "Sami Grace Atkins" },
  { id: 148, title: "Rose Hand", category: "Realism", image: "/images/tattoo-rose-hand.webp", alt: "Black and grey rose tattoo on the back of a hand", artist: "Sami Grace Atkins" },
  { id: 149, title: "Watercolour Dog", category: "Colour", image: "/images/tattoo-watercolour-dog.webp", alt: "Dog portrait tattoo with a watercolour splash background" },
  { id: 150, title: "Two Puppies", category: "Colour", image: "/images/tattoo-two-puppies.webp", alt: "Colour realism tattoo of two puppies in a dotwork diamond" },
  { id: 151, title: "Scorpion", category: "Traditional", image: "/images/tattoo-scorpion.webp", alt: "Bold black scorpion tattoo on a forearm" },
  { id: 152, title: "Floral & Butterfly Sleeve", category: "Realism", image: "/images/tattoo-floral-butterfly-sleeve.webp", alt: "Black and grey floral sleeve tattoo with a red butterfly", artist: "Sami Grace Atkins" },
  { id: 153, title: "Celestial Staircase", category: "Illustrative", image: "/images/tattoo-celestial-staircase.webp", alt: "Black tattoo of an arched window with a staircase, moon and stars" },
  { id: 154, title: "Shoulder Rose", category: "Realism", image: "/images/tattoo-shoulder-rose.webp", alt: "Black and grey rose tattoo on a shoulder", artist: "Sami Grace Atkins" },
  { id: 155, title: "Hibiscus Forearm", category: "Realism", image: "/images/tattoo-hibiscus-forearm.webp", alt: "Black and grey hibiscus tattoo with a small red detail on a forearm", artist: "Sami Grace Atkins" },
  { id: 156, title: "Dragon Chest Piece", category: "Realism", image: "/images/tattoo-dragon-and-woman-chest.webp", alt: "Black and grey realism chest tattoo of a woman and a dragon", artist: "Sami Grace Atkins" },
  { id: 157, title: "Florals & Blue Gem", category: "Colour", image: "/images/tattoo-florals-and-blue-gem.webp", alt: "Black and grey flowers with a blue gem on a forearm", artist: "Sami Grace Atkins" },
  { id: 158, title: "Peony Stem", category: "Fine Line", image: "/images/tattoo-peony-stem.webp", alt: "Black line peony tattoo on an inner arm" },
  { id: 159, title: "Wide-Eyed Creature", category: "Illustrative", image: "/images/tattoo-wide-eyed-creature.webp", alt: "Black and grey tattoo of a furry film creature with large eyes", artist: "Sami Grace Atkins" },
  { id: 160, title: "Tiger & Mandala", category: "Realism", image: "/images/tattoo-tiger-and-mandala.webp", alt: "Realistic tiger tattoo beneath a mandala on an upper arm", artist: "Sami Grace Atkins" },
  { id: 161, title: "German Shepherd", category: "Realism", image: "/images/tattoo-german-shepherd.webp", alt: "Realistic German shepherd portrait tattoo" },
  { id: 162, title: "Doberman & Florals", category: "Illustrative", image: "/images/tattoo-doberman-and-florals.webp", alt: "Black and grey doberman portrait tattoo framed with leaves" },
  { id: 163, title: "Two Dachshunds", category: "Realism", image: "/images/tattoo-two-dachshunds.webp", alt: "Portrait tattoos of two dachshunds in geometric frames" },
  { id: 164, title: "French Bulldog", category: "Colour", image: "/images/tattoo-french-bulldog.webp", alt: "Colour portrait tattoo of a French bulldog" },
  { id: 165, title: "Leopard & Mountains", category: "Realism", image: "/images/tattoo-leopard-and-mountains.webp", alt: "Black and grey realism tattoo of a leopard above mountains", artist: "Sami Grace Atkins" },
  { id: 166, title: "Small Dog Portrait", category: "Realism", image: "/images/tattoo-small-dog-portrait.webp", alt: "Black and grey portrait tattoo of a small dog with flowers", artist: "Sami Grace Atkins" },
  { id: 167, title: "Live Laugh Love", category: "Lettering", image: "/images/tattoo-live-laugh-love-script.webp", alt: "Script tattoo reading Live Laugh Love on a foot" },
  { id: 168, title: "Roses & Poppies", category: "Realism", image: "/images/tattoo-shoulder-roses-and-poppies.webp", alt: "Black and grey rose and poppy tattoos on a shoulder and arm", artist: "Sami Grace Atkins" },
  { id: 169, title: "Staffy Portrait", category: "Realism", image: "/images/tattoo-staffy-portrait.webp", alt: "Black and grey portrait tattoo of a dog on an inner arm" },
  { id: 170, title: "Bird & Blooms", category: "Realism", image: "/images/tattoo-bird-and-blooms.webp", alt: "Black and grey tattoo of a small bird among flowers", artist: "Sami Grace Atkins" },
  { id: 171, title: "Giddy Up", category: "Lettering", image: "/images/tattoo-giddy-up-script.webp", alt: "Script tattoo reading Giddy Up" },
  { id: 172, title: "Floral Sleeve & Green Gem", category: "Colour", image: "/images/tattoo-floral-sleeve-green-gem.webp", alt: "Black and grey floral sleeve tattoo with a green gem", artist: "Sami Grace Atkins" },
  { id: 173, title: "Half Floral Butterfly", category: "Fine Line", image: "/images/tattoo-half-floral-butterfly.webp", alt: "Butterfly tattoo with one wing made of flowers", artist: "Sami Grace Atkins" },
  { id: 174, title: "Manifest", category: "Lettering", image: "/images/tattoo-manifest-script.webp", alt: "Script tattoo reading Manifest above an ankle" },
  { id: 175, title: "Roses & Bird", category: "Realism", image: "/images/tattoo-roses-and-hummingbird.webp", alt: "Black and grey roses with a small bird on a thigh", artist: "Sami Grace Atkins" },
  { id: 176, title: "Roses & Name", category: "Lettering", image: "/images/tattoo-roses-and-name.webp", alt: "Black and grey roses with a script name on a thigh", artist: "Sami Grace Atkins" },
  { id: 177, title: "Oval Dog Portrait", category: "Realism", image: "/images/tattoo-dog-in-oval-frame.webp", alt: "Black and grey dog portrait tattoo in an oval frame" },
  { id: 178, title: "Woman & Roses", category: "Realism", image: "/images/tattoo-woman-and-roses.webp", alt: "Black and grey realism tattoo of a woman with roses in her hair", artist: "Sami Grace Atkins" },
  { id: 179, title: "Chrysanthemum", category: "Japanese", image: "/images/tattoo-white-chrysanthemum.webp", alt: "Black and grey chrysanthemum tattoo on an upper leg" },
  { id: 180, title: "Cat Portrait", category: "Realism", image: "/images/tattoo-cat-portrait.webp", alt: "Colour realism portrait tattoo of a cat" }
];

export const MOCK_REVIEWS = [
  { id: 1, name: "Liam O'Connor", rating: 5, date: "2 days ago", comment: "Sami did an absolute masterpiece on my sleeve. The detail in the black and grey realism is world class! Appointment process was super smooth.", source: "Trustpilot" },
  { id: 2, name: "Chloe Henderson", rating: 5, date: "1 week ago", comment: "Best tattoo and piercing studio in QLD! Clean, professional, friendly atmosphere. Mikaela's colour work is second to none.", source: "Trustpilot" },
  { id: 3, name: "Marcus Thorne", rating: 5, date: "2 weeks ago", comment: "Booked Shannon for a piercing and tradition piece. Impeccable hygiene and professional sterile setup.", source: "Trustpilot" },
  { id: 4, name: "Jessica Miller", rating: 5, date: "3 weeks ago", comment: "Got my fine line piece done here. So delicate and healed perfectly using their aftercare guidance.", source: "Trustpilot" },
  { id: 5, name: "Nathan Vance", rating: 5, date: "1 month ago", comment: "Absolute perfection. Highly recommend booking a session at The Tattoo House in Bundaberg!", source: "Trustpilot" }
];

export const EXPANDED_FAQS = [
  {
    q: "How much do tattoos cost at The Tattoo House?",
    a: "Fine line and lettering start from $150 AUD, custom designs from $250 and realism from $600. Full-day portrait, Japanese and sleeve sessions start from $1,200. Your final quote depends on size, detail and placement, and the $300 deposit comes off it."
  },
  {
    q: "What do you need for an accurate quote?",
    a: "Send your idea, the body area, a rough size in centimetres and two or three reference photos. Say whether you want colour, and mention any scars or existing ink nearby. An artist reviews the brief within 24 to 48 hours and replies with a price."
  },
  {
    q: "Does placement change the price?",
    a: "It can. Ribs, joints and other awkward areas may need more time, extra breaks or a different layout. A design on a flat, steady area such as the outer forearm is often quicker. We tell you if your chosen spot affects the quote."
  },
  {
    q: "Can I spread a large piece over several sessions?",
    a: "Yes. Sleeves, back pieces and detailed realism are usually completed in stages, with healing time between visits. That also lets you spread the spending. Your artist will plan the whole design first, then explain what each session should cover."
  },
  {
    q: "When You Arrive: Check-In & Studio Policy",
    a: "We operate strictly by appointment only to ensure absolute privacy and focus. Please arrive right on time for your scheduled slot at 75 Bourbong St, Bundaberg QLD. Government photo ID is required for all tattoo sessions."
  },
  {
    q: "Finalising Your Design & Brief Review",
    a: "Our resident artists (Sami Grace, Mikaela, and Shannon) review every design brief directly within 24 to 48 hours of submission. Custom sketches are finalized prior to or at the start of your session."
  },
  {
    q: "Booking Deposit & Payment Methods",
    a: "A mandatory $300 AUD deposit is required to lock in confirmed sessions. We accept Bank Transfer (OSKO), PayID, and Crypto (with a 10% discount). New clients can use discount code 'newbie' for 5% off."
  },
  {
    q: "Rescheduling, Cancellations & No-Shows",
    a: "We require a minimum 48-hour notice for any appointment reschedules. Cancellations or no-shows forfeit the booking deposit as artist time is permanently reserved."
  },
  {
    q: "Australia-Wide Mobile Tattoo & Piercing Services",
    a: "We offer professional mobile artist sessions across Australia. Travel fees and medical-grade portable setup logistics are quoted individually based on your location (home, private suite, or hotel)."
  },
  {
    q: "Plus Ones & Guests",
    a: "To maintain a calm, sterile, and focused studio environment, we kindly ask that you attend your appointment solo unless prior arrangements have been made with your artist."
  },
  {
    q: "Group Bookings",
    a: "Group and dual bookings (such as matching tattoos or piercing dates) can be coordinated by submitting separate booking requests or messaging us directly via WhatsApp."
  },
  {
    q: "Preparing for Your Appointment",
    a: "Get a solid night's sleep, hydrate heavily starting 48 hours prior, eat a high-protein meal 1–2 hours before arriving, and wear comfortable clothing. Never consume alcohol or blood-thinning painkillers beforehand."
  },
  {
    q: "Tattoo & Piercing Age Requirements",
    a: "Under Queensland legislation, tattooing is strictly restricted to individuals 18 years of age and older. Valid government photo ID is required."
  },
  {
    q: "Pain Management & Numbing Cream Guidance",
    a: "If you choose to use topical numbing cream, please apply it 1 hour prior to your arrival as per product instructions. Discuss with your artist beforehand."
  },
  {
    q: "Aftercare & Healing Timeline",
    a: "Follow our day-by-day healing guide: clean gently, moisturise sparingly with a fragrance-free balm for tattoos, and use sterile saline spray twice daily for piercings."
  },
  {
    q: "Cover-Ups, Scars & Reworks",
    a: "Our cover-up specialists expertly camouflage old tattoos and surgical or trauma scars using strategic composition, heavy contrast, and skilled color packing."
  },
  {
    q: "Touch-Up Policy",
    a: "We stand by our craftsmanship. Minor touch-ups required within 3 months of initial healing on eligible sessions are complimentary."
  },
  {
    q: "Gift Vouchers & Expiry",
    a: "Digital studio gift vouchers are valid for 3 years from the date of purchase and can be redeemed for any tattoo session, piercing, or deposit."
  },
  {
    q: "Consultation & Communication Channel",
    a: "All consultations are handled directly via our booking portal or WhatsApp (0489 980 653) to ensure a permanent written record of your design details."
  }
];

export const STUDIO_GUIDE_LINKS = [
  { label: 'Your First Tattoo Guide', href: '/your-first-tattoo/' },
  { label: 'Preparing for Your Appointment', href: '/preparing-for-a-tattoo/' },
  { label: 'Aftercare & Healing Guide', href: '/tattoo-aftercare/' },
  { label: 'Refund & Cancellation Policy', href: '/refund-policy/' },
];

export const BOOKING_SERVICE_CATEGORIES = [
  {
    id: 'tattoo',
    title: 'Tattoo Styles',
    group: 'tattoo',
    items: [
      {
        label: 'Black & Grey Realism',
        slug: 'black-and-grey-realism',
        aliases: ['black-and-grey-realism-tattoos', 'black-and-grey-tattoo', 'black-grey-realism', 'black & grey', 'black and grey']
      },
      {
        label: 'Fine-Line Realism',
        slug: 'fine-line-realism',
        aliases: ['fine-line-tattoos', 'fine-line-tattoo', 'fine-line', 'fine line', 'fine line & micro-tattoos']
      },
      {
        label: 'Custom Tattoo Design',
        slug: 'custom-tattoo-design',
        aliases: ['custom-tattoo-artist', 'custom-design-tattoo', 'custom-design', 'custom design', 'custom tattoo design & illustration']
      },
      {
        label: 'Colour Realism & Neotraditional',
        slug: 'colour-realism-neotraditional',
        aliases: ['colour-tattoo', 'colour-realism', 'colour', 'color']
      },
      {
        label: 'American Traditional',
        slug: 'american-traditional',
        aliases: ['american-traditional-tattoo-artists', 'traditional-tattoo', 'traditional']
      },
      {
        label: 'Japanese Traditional (Irezumi)',
        slug: 'japanese-traditional-irezumi',
        aliases: ['japanese-tattoo-artist', 'japanese-tattoo', 'japanese-irezumi', 'japanese', 'irezumi']
      },
      {
        label: 'Oriental',
        slug: 'oriental',
        aliases: ['oriental-tattoo', 'asian fusion']
      },
      {
        label: 'Blackwork / Dotwork / Geometric',
        slug: 'blackwork-dotwork-geometric',
        aliases: ['blackwork-geometric', 'blackwork', 'dotwork', 'geometric']
      },
      {
        label: 'Tribal & Cultural',
        slug: 'tribal-cultural',
        aliases: ['tribal', 'tribal & cultural artistry']
      },
      {
        label: 'Watercolour & Illustrative',
        slug: 'watercolour-illustrative',
        aliases: ['illustrative-tattoo', 'illustrative', 'watercolour', 'watercolour & illustrative art']
      },
      {
        label: 'Australiana',
        slug: 'australiana',
        aliases: ['australiana native flora & fauna']
      },
      {
        label: 'Lettering & Script',
        slug: 'lettering-script',
        aliases: ['script-tattoo', 'lettering-tattoo', 'lettering', 'script']
      },
      {
        label: 'Anime & Pop Culture',
        slug: 'anime-pop-culture',
        aliases: ['anime-tattoo-studios-near-me', 'anime-pop-culture-tattoo', 'anime']
      },
      {
        label: 'Portraits',
        slug: 'portraits',
        aliases: ['portrait-tattoos', 'portrait-tattoo', 'portrait']
      },
      {
        label: 'Microrealism',
        slug: 'microrealism',
        aliases: ['micro-realism-tattoo', 'microrealism-tattoo']
      },
      {
        label: 'Cover-Ups & Reworks',
        slug: 'cover-ups-reworks',
        aliases: ['cover-up-tattoo-artist', 'cover-ups-reworks-tattoo', 'cover-ups', 'cover up', 'rework']
      },
      {
        label: 'Scar Camouflage / Trauma Cover-Ups',
        slug: 'scar-camouflage-trauma-cover-ups',
        aliases: ['scar-camouflage', 'scar camouflage & trauma cover-ups']
      },
      {
        label: 'Gap Fillers & Flow Planning',
        slug: 'gap-fillers-flow-planning',
        aliases: ['gap-fillers', 'gap filler']
      },
      {
        label: 'Full-Day Sleeves & Backpieces',
        slug: 'full-day-sleeves-backpieces',
        aliases: ['full-day-sleeves', 'full-day sleeves & large-scale flow', 'sleeve', 'backpiece']
      },
      {
        label: 'Cosmetic Tattooing / PMU',
        slug: 'cosmetic-tattooing-pmu',
        aliases: ['cosmetic-pmu', 'cosmetic tattooing & pmu', 'pmu']
      },
      {
        label: 'Touch-Ups',
        slug: 'touch-ups',
        aliases: ['tattoo touch-ups & refresh', 'touch up']
      },
      {
        label: 'Flash Days',
        slug: 'flash-days',
        aliases: ['flash days & custom walk-ins', 'flash design', 'flash']
      }
    ]
  },
  {
    id: 'piercing',
    title: 'Piercing Services',
    group: 'piercing',
    items: [
      {
        label: 'Needle-Free Piercing ($45+ — Two Lobes / Double Operator)',
        slug: 'needle-free-piercing',
        aliases: ['needle-free', 'needle free'],
        defaultPlacement: '1st Lobe'
      },
      {
        label: 'Standard Needle — Ear Lobes ($45)',
        slug: 'standard-needle-ear-lobes',
        aliases: ['standard-needle', 'ear-lobe-piercing', 'ear lobe piercing', 'ear-lobe', 'ear lobe piercing (single / pair)'],
        defaultPlacement: '1st Lobe'
      },
      {
        label: 'Advanced Ear & Body Piercing ($45)',
        slug: 'advanced-ear-body-piercing',
        aliases: [
          'advanced-ear-body',
          'body & ear piercing',
          'helix-cartilage-piercings', 'helix-cartilage-piercing',
          'helix & cartilage',
          'helix & cartilage piercing',
          'conch-piercings', 'conch-piercing',
          'conch piercing',
          'conch piercing (inner / outer)',
          'daith-piercing',
          'daith piercing',
          'tragus-piercing',
          'tragus piercing',
          'rook-snug',
          'rook & snug piercing',
          'septum-piercing',
          'septum piercing',
          'nose-piercing', 'nostril-piercing',
          'nostril piercing',
          'nostril piercing (single / double)',
          'eyebrow-bridge',
          'eyebrow & bridge piercing',
          'lip-monroe-medusa',
          'lip, monroe, medusa & labret',
          'tongue-piercing',
          'tongue piercing',
          'belly-button-piercing', 'navel-piercing',
          'navel / belly button',
          'navel / belly button piercing'
        ],
        defaultPlacement: 'Helix'
      },
      {
        label: 'Specialised Ear & Body Piercing ($55+)',
        slug: 'specialised-ear-body-piercing',
        aliases: [
          'specialised-ear-body',
          'dermal-piercing', 'microdermal-surface-piercing',
          'microdermal & surface',
          'microdermal & surface piercing',
          'surface-dermal',
          'industrial-piercing',
          'industrial / scaffolding piercing',
          'nipple-piercing',
          'nipple piercing (single / pair)'
        ],
        defaultPlacement: 'Industrial'
      },
      {
        label: 'Jewellery Styling & Downsizing',
        slug: 'jewellery-styling-downsizing',
        aliases: ['jewellery styling', 'downsizing'],
        defaultPlacement: 'Helix'
      }
    ]
  }
];

export const BOOKING_PLACEMENTS = [
  {
    id: 'tattoo-placements',
    title: 'Tattoo Placements',
    group: 'tattoo',
    items: [
      'Forearm / Inner Arm',
      'Outer Bicep / Shoulder',
      'Full Sleeve / Half Sleeve',
      'Wrist / Hand / Fingers',
      'Chest / Sternum',
      'Ribs / Side Torso',
      'Stomach / Abdomen',
      'Upper Back / Shoulder Blade',
      'Lower Back / Full Back',
      'Neck / Behind the Ear',
      'Thigh / Leg',
      'Calf / Shin',
      'Ankle / Foot',
      'Other / Custom Placement'
    ]
  },
  {
    id: 'piercing-ear',
    title: 'Ear',
    group: 'piercing',
    items: [
      '1st Lobe',
      '2nd Lobe',
      '3rd Lobe',
      'Stacked Lobe',
      'Transverse Lobe',
      'Lobe Large Gauge',
      'Helix',
      'Forward Helix',
      'Conch',
      'Outer Conch',
      'Tragus',
      'Anti-Tragus',
      'Daith',
      'Rook',
      'Snug',
      'Industrial'
    ]
  },
  {
    id: 'piercing-nose-face',
    title: 'Nose & Face',
    group: 'piercing',
    items: ['Nostril', 'Septum', 'Bridge', 'Eyebrow', 'Cheek', 'Dahlia']
  },
  {
    id: 'piercing-lip-oral',
    title: 'Lip & Oral',
    group: 'piercing',
    items: [
      'Labret',
      'Vertical Labret',
      'Lip',
      'Ashley',
      'Jestrum',
      'Philtrum',
      'Smiley',
      'Tongue',
      'Tongue Webbing'
    ]
  },
  {
    id: 'piercing-body-surface',
    title: 'Body & Surface',
    group: 'piercing',
    items: ['Navel', 'Lower Navel', 'Nipple', 'Dermal', 'Surface']
  }
];

const PIERCING_PLACEMENT_HINTS = {
  conch: 'Conch',
  daith: 'Daith',
  tragus: 'Tragus',
  helix: 'Helix',
  rook: 'Rook',
  snug: 'Snug',
  industrial: 'Industrial',
  septum: 'Septum',
  nostril: 'Nostril',
  eyebrow: 'Eyebrow',
  bridge: 'Bridge',
  lip: 'Lip',
  labret: 'Labret',
  tongue: 'Tongue',
  navel: 'Navel',
  nipple: 'Nipple',
  dermal: 'Dermal',
  microdermal: 'Dermal',
  surface: 'Surface',
  lobe: '1st Lobe'
};

export function findBookingServiceByQuery(rawQuery) {
  if (!rawQuery || typeof rawQuery !== 'string') return null;
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return null;

  const slugified = normalized.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  for (const category of BOOKING_SERVICE_CATEGORIES) {
    for (const item of category.items) {
      const labelLower = item.label.toLowerCase();
      const aliases = item.aliases || [];
      const exactMatch =
        item.slug === normalized ||
        item.slug === slugified ||
        labelLower === normalized ||
        aliases.some(a => a.toLowerCase() === normalized || a.toLowerCase() === slugified);

      if (exactMatch) {
        let suggestedPlacement = item.defaultPlacement || null;
        if (category.group === 'piercing') {
          for (const [hintKey, placementVal] of Object.entries(PIERCING_PLACEMENT_HINTS)) {
            if (normalized.includes(hintKey)) {
              suggestedPlacement = placementVal;
              break;
            }
          }
        }
        return {
          ...item,
          group: category.group,
          suggestedPlacement
        };
      }
    }
  }

  // Fallback partial match (e.g. "Flash Design: Rose Dagger", "Piercing")
  if (normalized.includes('flash')) {
    const flashItem = BOOKING_SERVICE_CATEGORIES[0].items.find(i => i.slug === 'flash-days');
    if (flashItem) return { ...flashItem, group: 'tattoo', suggestedPlacement: null };
  }
  for (const category of BOOKING_SERVICE_CATEGORIES) {
    for (const item of category.items) {
      const aliases = item.aliases || [];
      if (
        item.label.toLowerCase().includes(normalized) ||
        normalized.includes(item.slug) ||
        aliases.some(a => normalized.includes(a.toLowerCase()))
      ) {
        let suggestedPlacement = item.defaultPlacement || null;
        if (category.group === 'piercing') {
          for (const [hintKey, placementVal] of Object.entries(PIERCING_PLACEMENT_HINTS)) {
            if (normalized.includes(hintKey)) {
              suggestedPlacement = placementVal;
              break;
            }
          }
        }
        return {
          ...item,
          group: category.group,
          suggestedPlacement
        };
      }
    }
  }

  return null;
}

export { TATTOO_STYLES, PIERCING_DETAILED_SERVICES, ALL_DETAILED_SERVICES, getServiceBySlug, PIERCING_PRICE_MENU } from '@/src/data/servicesData';
