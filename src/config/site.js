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

export const ARTISTS = [
  {
    id: "sami-grace-atkins",
    name: "Sami Grace Atkins",
    slug: "sami-grace-atkins",
    role: "Lead Artist & Owner",
    bio: "Specializing in fine line micro-tattoos, stunning black & grey realism, and delicate illustrative work with over 8 years of professional tattooing experience.",
    specialties: ["Fine Line & Micro-Tattoos", "Black & Grey Realism", "Illustrative & Floral"],
    rate: 180,
    status: "open",
    image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg"
  },
  {
    id: "mikaela-atkins",
    name: "Mikaela Atkins",
    slug: "mikaela-atkins",
    role: "Senior Resident Artist",
    bio: "Master of colour realism, neotraditional masterpieces, and vibrant Japanese fusion designs with meticulous attention to detail.",
    specialties: ["Colour Realism & Neotraditional", "Japanese Fusion", "Custom Colour Work"],
    rate: 170,
    status: "open",
    image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg"
  },
  {
    id: "shannon-cooney",
    name: "Shannon Cooney",
    slug: "shannon-cooney",
    role: "Resident Artist & Body Piercer",
    bio: "Exceptional talent in American traditional, blackwork dotwork, seamless cover-up transitions, and professional body piercing.",
    specialties: ["American Traditional", "Blackwork & Dotwork", "Cover-Ups & Professional Piercing"],
    rate: 160,
    status: "open",
    image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg"
  }
];

export const TATTOO_SERVICES = [
  { id: "black-grey-realism", name: "Black & Grey Realism / Portrait", desc: "Lifelike portraits, statues, and cinematic shadow work.", priceFrom: 350, duration: "Full/Half Day", bullets: ["Photorealistic accuracy", "Custom cinematic shading", "Seamless blending"], category: "Tattoo" },
  { id: "fine-line", name: "Fine Line & Micro-Tattoos", desc: "Delicate, single-needle or fine grouping tattoos with crisp precision.", priceFrom: 120, duration: "1-2 hrs", bullets: ["Ultra-fine precision needles", "Delicate botanical & script", "Quick healing timeline"], category: "Tattoo" },
  { id: "custom-design", name: "Custom Tattoo Design & Illustration", desc: "Standalone bespoke conceptual design tailored specifically to your vision.", priceFrom: 200, duration: "Consultation", bullets: ["Original hand-drawn concepts", "Direct artist collaboration", "Tailored to your body flow"], category: "Tattoo" },
  { id: "colour-realism", name: "Colour Realism & Neotraditional", desc: "Vibrant hues, bold lines, and timeless illustrative compositions.", priceFrom: 300, duration: "Full/Half Day", bullets: ["High saturation pigments", "Rich dimensional contrast", "Timeless neotraditional lines"], category: "Tattoo" },
  { id: "american-traditional", name: "American Traditional", desc: "Bold black outlines, high contrast solids, and classic timeless flash.", priceFrom: 180, duration: "1-3 hrs", bullets: ["Iconic bold outlines", "Aged longevity solids", "Classic Americana flash"], category: "Tattoo" },
  { id: "japanese-irezumi", name: "Japanese Traditional / Irezumi", desc: "Sleeves and backpieces featuring dragons, koi, cherry blossoms, and waves.", priceFrom: 400, duration: "Full Day", bullets: ["Traditional background wind/waves", "Authentic mythological motifs", "Full body flow composition"], category: "Tattoo" },
  { id: "blackwork-geometric", name: "Blackwork / Dotwork / Geometric", desc: "Mandalas, sacred geometry, heavy black whipshading, and blackout.", priceFrom: 220, duration: "2-4 hrs", bullets: ["Immaculate dotwork symmetry", "Heavy black packing", "Sacred geometry patterns"], category: "Tattoo" },
  { id: "tribal-cultural", name: "Tribal & Cultural Artistry", desc: "Honoring traditional cultural motifs with respectful, authentic execution.", priceFrom: 250, duration: "3-5 hrs", bullets: ["Authentic heritage patterns", "Bold solid black work", "Body contour alignment"], category: "Tattoo" },
  { id: "watercolour-illustrative", name: "Watercolour & Illustrative Art", desc: "Painterly color splashes, sketch lines, and artistic abstracts.", priceFrom: 240, duration: "2-4 hrs", bullets: ["Vibrant pigment splashes", "Creative sketchy linework", "Unique custom painterly flow"], category: "Tattoo" },
  { id: "australiana", name: "Australiana Native Flora & Fauna", desc: "Eucs, banksias, king parrots, and iconic Australian wildlife.", priceFrom: 200, duration: "2-4 hrs", bullets: ["Detailed native botanicals", "Vibrant local wildlife", "Custom eucalyptus framing"], category: "Tattoo" },
  { id: "cover-ups", name: "Cover-Ups & Reworks", desc: "Expert camouflage of old or unwanted tattoos into breathtaking new art.", priceFrom: 250, duration: "Consultation required", bullets: ["Strategic color packing", "Expert distraction shading", "Complete transformation"], category: "Tattoo" },
  { id: "scar-camouflage", name: "Scar Camouflage & Trauma Cover-Ups", desc: "Sensitive, professional ink integration over healed surgical or trauma scars.", priceFrom: 280, duration: "Consultation required", bullets: ["Specialized scar tissue care", "Skin tone blending", "Restoring skin confidence"], category: "Tattoo" },
  { id: "gap-fillers", name: "Gap Fillers & Flow Planning", desc: "Seamless mosaic filler pieces to unify existing tattoo collections.", priceFrom: 150, duration: "1-2 hrs", bullets: ["Connecting standalone pieces", "Complementary framing", "Optimizing negative space"], category: "Tattoo" },
  { id: "full-day-sleeves", name: "Full-Day Sleeves & Large-Scale Flow", desc: "Immersive multi-session large scale body art planning and execution.", priceFrom: 600, duration: "Full Day", bullets: ["Cohesive multi-session planning", "Maximum endurance pacing", "Bespoke anatomical flow"], category: "Tattoo" },
  { id: "cosmetic-pmu", name: "Cosmetic Tattooing & PMU", desc: "Microblading, lip blush, and powder brow enhancements.", priceFrom: 350, duration: "2-3 hrs", bullets: ["Natural hair-stroke precision", "Long-lasting pigment retention", "Custom facial symmetry mapping"], category: "Tattoo" },
  { id: "touch-ups", name: "Tattoo Touch-Ups & Refresh", desc: "Refreshing healed tattoos with crisp linework and colour touch-ups.", priceFrom: 100, duration: "1 hr", bullets: ["Line crispness restoration", "Colour vibrancy boost", "Expert healing review"], category: "Tattoo" },
  { id: "flash-days", name: "Flash Days & Custom Walk-Ins", desc: "Pre-drawn collector flash sheets ready to claim on the spot.", priceFrom: 150, duration: "Walk-in / Booked", bullets: ["Exclusive pre-drawn sheets", "One-off collector designs", "Fast-track appointment slots"], category: "Tattoo" }
];

export const PIERCING_SERVICES = [
  { id: "ear-lobe", name: "Ear Lobe Piercing (Single / Pair)", desc: "Classic precision ear lobe piercing using implant-grade titanium.", priceFrom: 50, duration: "25 mins", bullets: ["ASTM F136 implant titanium", "Sterile single-use needles", "Gentle aftercare guidance"], category: "Piercing" },
  { id: "helix-cartilage", name: "Helix & Cartilage Piercing", desc: "Upper ear cartilage piercing with custom titanium stud or ring.", priceFrom: 65, duration: "30 mins", bullets: ["Precision angle mapping", "Custom post sizing", "Minimal swelling protocols"], category: "Piercing" },
  { id: "conch-piercing", name: "Conch Piercing (Inner / Outer)", desc: "Inner or outer conch cartilage piercing with secure titanium labret.", priceFrom: 70, duration: "30 mins", bullets: ["Secure labret fitting", "Optimal healing clearance", "Professional alignment"], category: "Piercing" },
  { id: "daith-piercing", name: "Daith Piercing", desc: "Snug inner cartilage fold piercing tailored with captive bead ring.", priceFrom: 75, duration: "30 mins", bullets: ["Expert fold navigation", "Anatomical custom sizing", "Premium ring options"], category: "Piercing" },
  { id: "tragus-piercing", name: "Tragus Piercing", desc: "Small tragus cartilage piercing with precision placement.", priceFrom: 65, duration: "30 mins", bullets: ["Delicate cartilage care", "Threadless titanium tops", "Snug flush fit"], category: "Piercing" },
  { id: "industrial-piercing", name: "Industrial / Scaffolding Piercing", desc: "Straight barbell connecting two distinct cartilage piercings.", priceFrom: 85, duration: "40 mins", bullets: ["Dual alignment accuracy", "Custom industrial bar sizing", "Advanced healing tips"], category: "Piercing" },
  { id: "rook-snug", name: "Rook & Snug Piercing", desc: "Advanced ear ridge cartilage piercings.", priceFrom: 75, duration: "30 mins", bullets: ["Specialized ridge technique", "Curved barbell styling", "Expert supervision"], category: "Piercing" },
  { id: "septum-piercing", name: "Septum Piercing", desc: "Precise sweet-spot nasal septum piercing with titanium circular barbell.", priceFrom: 80, duration: "30 mins", bullets: ["Sweet spot accuracy", "Concealable retainers available", "Painless quick clamp-free method"], category: "Piercing" },
  { id: "nostril-piercing", name: "Nostril Piercing (Single / Double)", desc: "Classic nose piercing with nostril screw or threadless labret.", priceFrom: 65, duration: "25 mins", bullets: ["Flattering facial placement", "Secure threadless backing", "Easy healing profile"], category: "Piercing" },
  { id: "eyebrow-bridge", name: "Eyebrow & Bridge Piercing", desc: "Surface and facial bridge piercings with curved or straight barbells.", priceFrom: 75, duration: "30 mins", bullets: ["Curved barbell stability", "Precise depth measurement", "Modern facial aesthetics"], category: "Piercing" },
  { id: "lip-monroe-medusa", name: "Lip, Monroe, Medusa & Labret", desc: "Oral cavity and lip perimeter piercings with internal titanium backing.", priceFrom: 75, duration: "30 mins", bullets: ["Teeth & gum safe backing", "Custom post length", "Swelling allowance sizing"], category: "Piercing" },
  { id: "tongue-piercing", name: "Tongue Piercing", desc: "Professional sterile tongue piercing with titanium barbell.", priceFrom: 80, duration: "30 mins", bullets: ["Safe nerve-free placement", "Downsizing timeline plan", "Hydration & food guide"], category: "Piercing" },
  { id: "navel-piercing", name: "Navel / Belly Button Piercing", desc: "Standard or floating navel piercing with implant-grade curved barbell.", priceFrom: 75, duration: "30 mins", bullets: ["Anatomical belly fold assessment", "Curved titanium barbell", "Snag-free positioning"], category: "Piercing" },
  { id: "surface-dermal", name: "Microdermal & Surface Piercing", desc: "Single-point microdermal anchors and surface bars placed expertly.", priceFrom: 90, duration: "40 mins", bullets: ["Titanium dermal anchors", "Multi-placement versatility", "Secure punch technique"], category: "Piercing" },
  { id: "nipple-piercing", name: "Nipple Piercing (Single / Pair)", desc: "Professional, secure body piercing with titanium barbells.", priceFrom: 85, duration: "35 mins", bullets: ["Private sterile procedure suite", "Exact parallel alignment", "Implant-grade barbells"], category: "Piercing" },
  { id: "jewellery-styling-downsizing", name: "Jewellery Styling & Downsizing", desc: "Professional fitting and upgrading to ASTM F136 implant-grade titanium.", priceFrom: 40, duration: "20 mins", bullets: ["Post downsizing for healing", "Anodized titanium colors", "Luxury threadless tops"], category: "Piercing" }
];

export const SERVICES = [...TATTOO_SERVICES, ...PIERCING_SERVICES];

export const CATEGORIES = [
  { id: "tattoo", name: "Tattoo Artistry", desc: "Realism, fine line, Japanese, traditional, and large scale sleeves." },
  { id: "piercing", name: "Professional Piercing", desc: "Ear, facial, and body piercings using implant-grade titanium." }
];

export const PRODUCTS = [
  {
    id: "prod-1",
    name: "Digital Studio Gift Voucher ($100)",
    slug: "digital-gift-voucher",
    category: "giftcards",
    price: 100.00,
    description: "Redeemable for any tattoo session or piercing appointment.",
    badge: "Gift",
    image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg"
  }
];

export const TOUR_DATES = [
  { id: 1, city: "Brisbane, QLD", dates: "Feb 12 – Feb 15", venue: "Fortitude Valley Guest Studio", status: "Booking Open" },
  { id: 2, city: "Gold Coast, QLD", dates: "Mar 05 – Mar 08", venue: "Burleigh Heads Private Suite", status: "Booking Open" },
  { id: 3, city: "Sydney, NSW", dates: "Apr 18 – Apr 22", venue: "Surry Hills Pop-Up Studio", status: "Limited Slots" },
  { id: 4, city: "Melbourne, VIC", dates: "May 10 – May 14", venue: "Collingwood Resident Loft", status: "Waiting List" }
];

export const WORK_GALLERY = [
  { id: 1, title: "Black & Grey Sleeve Masterpiece", artist: "Sami Grace Atkins", category: "Realism", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" },
  { id: 2, title: "Fine Line Botanical Floral", artist: "Sami Grace Atkins", category: "Fine Line", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" },
  { id: 3, title: "Japanese Dragon Backpiece", artist: "Mikaela Atkins", category: "Japanese", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" },
  { id: 4, title: "Neotraditional Panther", artist: "Mikaela Atkins", category: "Colour", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" },
  { id: 5, title: "Traditional Eagle & Dagger", artist: "Shannon Cooney", category: "Traditional", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" },
  { id: 6, title: "Geometric Mandalas", artist: "Shannon Cooney", category: "Blackwork", image: "/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg" }
];

export const MOCK_REVIEWS = [
  { id: 1, name: "Liam O'Connor", rating: 5, date: "2 days ago", comment: "Sami did an absolute masterpiece on my sleeve. The detail in the black and grey realism is world class! Appointment process was super smooth.", source: "Trustpilot" },
  { id: 2, name: "Chloe Henderson", rating: 5, date: "1 week ago", comment: "Best tattoo and piercing studio in QLD! Clean, professional, friendly atmosphere. Mikaela's colour work is second to none.", source: "Trustpilot" },
  { id: 3, name: "Marcus Thorne", rating: 5, date: "2 weeks ago", comment: "Booked Shannon for a piercing and tradition piece. Impeccable hygiene and professional sterile setup.", source: "Trustpilot" },
  { id: 4, name: "Jessica Miller", rating: 5, date: "3 weeks ago", comment: "Got my fine line piece done here. So delicate and healed perfectly using their aftercare guidance.", source: "Trustpilot" },
  { id: 5, name: "Nathan Vance", rating: 5, date: "1 month ago", comment: "Absolute perfection. Highly recommend booking a session at The Tattoo House in Bundaberg!", source: "Trustpilot" }
];

export const BLOG_POSTS = [
  {
    slug: "preparing-for-your-first-tattoo-bundaberg",
    title: "Preparing for Your First Tattoo in Bundaberg QLD: Complete Appointment Guide",
    excerpt: "Everything you need to know before stepping into The Tattoo House—from hydration and rest to design approval and our $300 booking deposit.",
    date: "January 15, 2026",
    author: "Sami Grace Atkins",
    readTime: "7 min read",
    content: `Stepping into a professional studio for your first tattoo is an exciting milestone. At The Tattoo House in Bundaberg QLD, we want your appointment to be seamless, comfortable, and unforgettable. Here is your complete guide to preparing for your session.

### 1. The Appointment-Only Advantage
We operate on a strictly appointment-only basis. This ensures that every client receives our artists' undivided attention without interruptions or crowded waiting rooms. When you book with us, that time block is exclusively yours.

### 2. Rest, Hydration & Nutrition
Your body handles the tattooing process much better when it is well-prepared:
- **Get a Full Night's Sleep:** Arriving well-rested improves your pain tolerance and helps your immune system.
- **Hydrate Heavily:** Drink plenty of water starting 48 hours prior. Hydrated skin takes ink much more cleanly.
- **Eat a Solid Meal:** Never come on an empty stomach. Eat a high-protein meal 1 to 2 hours before your session to keep your blood sugar stable.

### 3. What to Wear
Wear dark, comfortable clothing that provides easy access to your tattoo placement area without restricting your movement. Keep in mind that ink can occasionally stain fabrics, so leave your finest whites at home!`
  },
  {
    slug: "mobile-tattoo-artist-services-australia-wide",
    title: "Mobile Tattoo Artist Services Australia-Wide: How It Works & What to Expect",
    excerpt: "Discover how The Tattoo House brings world-class custom tattooing and body piercing directly to your home, private suite, or hotel anywhere in Australia.",
    date: "February 02, 2026",
    author: "Mikaela Atkins",
    readTime: "6 min read",
    content: `Not everyone can make the journey to our Bundaberg QLD flagship studio. That is why The Tattoo House offers exclusive mobile tattoo artist services across Australia.

### How Our Mobile Service Operates
Whether you are located in Brisbane, Sydney, Melbourne, the Gold Coast, or regional hubs, our mobile touring setup brings hospital-grade hygiene and professional studio equipment directly to your private space.

### Safety & Sterility Standards
Our mobile setups utilize portable autoclaves, single-use sterile barrier films, ultrasonic cleaning, and medical-grade disinfectants. You receive the exact same pristine sterility standards on the road as you do in our flagship studio.`
  },
  {
    slug: "tattoo-piercing-aftercare-timeline-days-1-to-42",
    title: "Tattoo & Piercing Aftercare Timeline: Days 1 to 42 Healing Guide",
    excerpt: "A day-by-day roadmap to healing your new tattoo or body piercing with professional aftercare balms and sterile saline sprays.",
    date: "February 20, 2026",
    author: "Shannon Cooney",
    readTime: "9 min read",
    content: `Proper aftercare is 50% of the tattoo and piercing process. Here is your definitive timeline for flawless healing.

### Days 1 to 3: The Initial Healing Phase
For tattoos, keep your initial bandage on as instructed (24–48 hours). Wash gently with lukewarm water and antibacterial soap, pat dry, and apply a paper-thin layer of InkHeal butter. For piercings, leave initial titanium jewelry untouched and spray sterile saline twice daily.

### Days 4 to 14: Peeling and Scab Care
Tattoos will experience light peeling; never pick or scratch flaking skin. Piercings will form soft lymph crusties—soften them gently with saline spray before wiping clean with sterile non-woven gauze.`
  },
  {
    slug: "fine-line-vs-black-grey-realism-choosing-style",
    title: "Fine-Line vs Black & Grey Realism: Choosing the Right Tattoo Style",
    excerpt: "Compare fine-line minimalism and cinematic black & grey realism to decide which aesthetic best suits your next custom piece.",
    date: "March 10, 2026",
    author: "Sami Grace Atkins",
    readTime: "6 min read",
    content: `Choosing the right tattoo style is a personal journey. Let's compare two of our most requested genres at The Tattoo House: Fine-Line and Black & Grey Realism.

### Fine-Line Precision
Fine-line tattoos utilize single-needle or tight round liner groupings to create ultra-delicate, intricate botanical, script, and minimalist illustrations. They offer a subtle, elegant aesthetic.

### Cinematic Black & Grey Realism
Black & grey realism focuses on photographic accuracy, dramatic lighting, smooth shadow gradients, and deep tonal contrast. Ideal for portraits, animal wildlife, statues, and dramatic storytelling sleeves.`
  }
];

export const EXPANDED_FAQS = [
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
    a: "If you choose to use topical numbing cream, please apply it 1 hour prior to your arrival and wrap it in plastic wrap as per product instructions. Discuss with your artist beforehand."
  },
  {
    q: "Aftercare & Healing Timeline",
    a: "Follow our day-by-day healing guide: clean gently, moisturize sparingly with InkHeal butter for tattoos, and use sterile saline spray twice daily for piercings."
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
  { label: 'Preparing for Your Appointment', href: '/preparing-for-your-appointment/' },
  { label: 'Aftercare & Healing Guide', href: '/aftercare-guide/' },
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
        aliases: ['black-and-grey-tattoo', 'black-grey-realism', 'black & grey', 'black and grey']
      },
      {
        label: 'Fine-Line Realism',
        slug: 'fine-line-realism',
        aliases: ['fine-line-tattoo', 'fine-line', 'fine line', 'fine line & micro-tattoos']
      },
      {
        label: 'Custom Tattoo Design',
        slug: 'custom-tattoo-design',
        aliases: ['custom-design-tattoo', 'custom-design', 'custom design', 'custom tattoo design & illustration']
      },
      {
        label: 'Colour Realism & Neotraditional',
        slug: 'colour-realism-neotraditional',
        aliases: ['colour-tattoo', 'colour-realism', 'colour', 'color']
      },
      {
        label: 'American Traditional',
        slug: 'american-traditional',
        aliases: ['traditional-tattoo', 'traditional']
      },
      {
        label: 'Japanese Traditional (Irezumi)',
        slug: 'japanese-traditional-irezumi',
        aliases: ['japanese-tattoo', 'japanese-irezumi', 'japanese', 'irezumi']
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
        aliases: ['lettering-tattoo', 'lettering', 'script']
      },
      {
        label: 'Anime & Pop Culture',
        slug: 'anime-pop-culture',
        aliases: ['anime-pop-culture-tattoo', 'anime']
      },
      {
        label: 'Portraits',
        slug: 'portraits',
        aliases: ['portrait-tattoo', 'portrait']
      },
      {
        label: 'Microrealism',
        slug: 'microrealism',
        aliases: ['microrealism-tattoo']
      },
      {
        label: 'Cover-Ups & Reworks',
        slug: 'cover-ups-reworks',
        aliases: ['cover-ups-reworks-tattoo', 'cover-ups', 'cover up', 'rework']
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
          'helix-cartilage-piercing',
          'helix & cartilage',
          'helix & cartilage piercing',
          'conch-piercing',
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
          'nostril-piercing',
          'nostril piercing',
          'nostril piercing (single / double)',
          'eyebrow-bridge',
          'eyebrow & bridge piercing',
          'lip-monroe-medusa',
          'lip, monroe, medusa & labret',
          'tongue-piercing',
          'tongue piercing',
          'navel-piercing',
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
          'microdermal-surface-piercing',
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
