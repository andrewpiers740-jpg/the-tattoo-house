// Search copy for each service page, following docs/keywords/keyword-map.md.
// SERVICE_SEO: page title, meta description, main heading and hero line.
// SERVICE_GUIDES: a question section; cards are [question, answer, link target, link text].
import { ALL_DETAILED_SERVICES } from './servicesData';

const from = (slug) => `$${ALL_DETAILED_SERVICES.find((s) => s.slug === slug).priceFrom}`;

export const SERVICE_SEO = {
  'black-and-grey-realism-tattoos': {
    title: 'Black and Grey Realism Tattoos | Book in Bundaberg',
    description: `Black and grey realism tattoos with soft shading and strong contrast, from ${from('black-and-grey-realism-tattoos')}. Book a custom design in Bundaberg or ask about mobile visits.`,
    h1: 'Black and Grey Realism Tattoos in Bundaberg',
    sub: 'Black and grey realism tattoos build depth from diluted black ink, smooth shading and open skin. Every piece is drawn for your body and booked by appointment.',
  },
  'realism-tattoo': {
    title: 'Realism Tattoo in Bundaberg | Book The Tattoo House',
    description: `Plan a realism tattoo of a pet, portrait, statue or landscape, from ${from('realism-tattoo')}. Send your photo and book a custom session in Bundaberg or mobile AU-wide.`,
    h1: 'Realism Tattoo Artists in Bundaberg',
    sub: 'A realism tattoo turns a photo into skin, with accurate proportions, believable light and texture you can almost feel.',
  },
  'japanese-tattoo-artist': {
    title: 'Japanese Tattoo Artist | Book The Tattoo House QLD',
    description: `Work with a Japanese tattoo artist on dragons, koi, half sleeves and back pieces. Custom irezumi-inspired work from ${from('japanese-tattoo-artist')} in Bundaberg and mobile.`,
    h1: 'Find a Japanese Tattoo Artist in Bundaberg',
    sub: 'A Japanese tattoo artist plans the subject, background and body flow together, so a sleeve or back piece reads as one design.',
  },
  'fine-line-tattoos': {
    title: 'Fine Line Tattoos in Bundaberg | Book a Custom Design',
    description: `Fine line tattoos with clean, delicate strokes, from ${from('fine-line-tattoos')}. Florals, script and small symbols by appointment in Bundaberg or mobile Australia-wide.`,
    h1: 'Fine Line Tattoos in Bundaberg',
    sub: 'Fine line tattoos use thin, controlled strokes for florals, script and small symbols that stay light on the skin.',
  },
  'american-traditional-tattoo-artists': {
    title: 'American Traditional Tattoo Artists | Book Bundaberg',
    description: `Looking for American traditional tattoo artists? Bold outlines, solid colour and classic designs from ${from('american-traditional-tattoo-artists')}, booked by appointment in Bundaberg.`,
    h1: 'American Traditional Tattoo Artists in Bundaberg',
    sub: 'American traditional tattoo artists work with bold outlines, heavy black and a small set of solid colours that stay easy to read.',
  },
  'oriental-tattoo': {
    title: 'Oriental Tattoo Designs | Book The Tattoo House QLD',
    description: `Plan an oriental tattoo with dragons, tigers, lotus or brushwork, designed with care for its meaning. From ${from('oriental-tattoo')} in Bundaberg, by appointment.`,
    h1: 'Oriental Tattoo & Asian Fusion Designs in Bundaberg',
    sub: 'An oriental tattoo draws on East Asian art, from Chinese dragons to ink-wash landscapes, shaped to suit your body.',
  },
  'script-tattoo': {
    title: 'Script Tattoo & Lettering | Book The Tattoo House',
    description: `Get a script tattoo drawn by hand for your name, quote or date, from ${from('script-tattoo')}. Spelling checked with you before we start. Book in Bundaberg today.`,
    h1: 'Script Tattoo & Custom Lettering in Bundaberg',
    sub: 'A script tattoo should be easy to read now and in ten years. We draw each letter to fit the words and the placement.',
  },
  'anime-tattoo-studios-near-me': {
    title: 'Anime Tattoo Studios Near Me | Book in Bundaberg',
    description: `Searching anime tattoo studios near me? Book custom manga, game and film pieces from ${from('anime-tattoo-studios-near-me')} at The Tattoo House Bundaberg, or ask about mobile.`,
    h1: 'Anime Tattoo Studios Near Me: Book in Bundaberg',
    sub: 'If you are comparing anime tattoo studios near me, look for clean linework, correct proportions and colour that matches the source.',
  },
  'illustrative-tattoo': {
    title: 'Illustrative Tattoo Designs | Book The Tattoo House',
    description: `An illustrative tattoo looks drawn, not photographed. Custom engraving, storybook and botanical work from ${from('illustrative-tattoo')}, by appointment in Bundaberg.`,
    h1: 'Illustrative Tattoo Designs in Bundaberg',
    sub: 'An illustrative tattoo keeps the marks of a drawing, with visible linework, hatching and shading that tell a story.',
  },
  'portrait-tattoos': {
    title: 'Portrait Tattoos of People & Pets | Book Bundaberg',
    description: `Portrait tattoos of family, pets and people you admire, worked from your best photo. Priced from ${from('portrait-tattoos')} and booked by appointment in Bundaberg.`,
    h1: 'Portrait Tattoos in Bundaberg',
    sub: 'Portrait tattoos depend on small things: the eyes, the light and the tilt of a head. We start with your photo and plan from there.',
  },
  'micro-realism-tattoo': {
    title: 'Micro Realism Tattoo | Book The Tattoo House QLD',
    description: `A micro realism tattoo puts real detail into a small space. Pets, flowers and tiny scenes from ${from('micro-realism-tattoo')}, by appointment in Bundaberg or mobile AU.`,
    h1: 'Micro Realism Tattoo Artists in Bundaberg',
    sub: 'A micro realism tattoo shrinks lifelike shading into a small design, planned so it still reads clearly once healed.',
  },
  'colour-tattoo': {
    title: 'Colour Tattoo in Bundaberg | Book The Tattoo House',
    description: `Plan a colour tattoo with rich, balanced tones, from ${from('colour-tattoo')}. Colour realism, neotraditional and floral work by appointment in Bundaberg or mobile.`,
    h1: 'Colour Tattoo Artists in Bundaberg',
    sub: 'A colour tattoo works best when the palette suits your skin tone, the placement and the time you spend in the sun.',
  },
  'cover-up-tattoo-artist': {
    title: 'Cover Up Tattoo Artist | Book The Tattoo House QLD',
    description: `Talk to a cover up tattoo artist about hiding, reworking or refreshing old ink, from ${from('cover-up-tattoo-artist')}. Send a clear photo for honest advice in Bundaberg.`,
    h1: 'Cover Up Tattoo Artist in Bundaberg',
    sub: 'A cover up tattoo artist looks at how dark, large and old your tattoo is, then plans a new design that can hide it.',
  },
  'custom-tattoo-artist': {
    title: 'Custom Tattoo Artist | Book The Tattoo House QLD',
    description: `Work one-on-one with a custom tattoo artist from first idea to finished piece, from ${from('custom-tattoo-artist')}. Send your brief and book in Bundaberg or mobile.`,
    h1: 'Custom Tattoo Artist in Bundaberg',
    sub: 'A custom tattoo artist starts with your idea and your body, then draws something made only for you.',
  },
  'ear-lobe-piercing': {
    title: 'Lobe Piercing in Bundaberg | Book The Tattoo House',
    description: `Lobe piercing from ${from('ear-lobe-piercing')} with sterile single-use needles and surgical steel jewellery included. Book by appointment in Bundaberg, or ask about mobile.`,
    h1: 'Lobe Piercing in Bundaberg',
    sub: 'Lobe piercing done with a sterile needle, marked by hand and fitted with starter jewellery. We never use a piercing gun.',
  },
  'helix-cartilage-piercings': {
    title: 'Helix Cartilage Piercings | Book The Tattoo House',
    description: `Helix cartilage piercings from ${from('helix-cartilage-piercings')} with flat-back jewellery included. Single, double and forward helix by appointment in Bundaberg QLD.`,
    h1: 'Helix Cartilage Piercings in Bundaberg',
    sub: 'Helix cartilage piercings sit along the upper rim of the ear, placed to suit your ear shape and any jewellery you want later.',
  },
  'conch-piercings': {
    title: 'Conch Piercings in Bundaberg | Book The Tattoo House',
    description: `Conch piercings from ${from('conch-piercings')} with a surgical steel flat-back included. Inner and outer conch placement checked first. Book your visit in Bundaberg.`,
    h1: 'Conch Piercings in Bundaberg',
    sub: 'Conch piercings sit in the bowl of the ear, where one well-placed stud or ring can anchor the whole look.',
  },
  'daith-piercing': {
    title: 'Daith Piercing in Bundaberg | Book The Tattoo House',
    description: `Daith piercing from ${from('daith-piercing')} with starter jewellery included and your ear anatomy checked first. Book a private appointment in Bundaberg or ask about mobile.`,
    h1: 'Daith Piercing in Bundaberg',
    sub: 'A daith piercing passes through the inner fold of the ear, so the shape of that fold decides what will fit.',
  },
  'septum-piercing': {
    title: 'Septum Piercing Bundaberg | Book The Tattoo House',
    description: `Septum piercing from ${from('septum-piercing')} with starter jewellery included and placement checked by hand. Easy to flip up for work. Book in Bundaberg QLD by appointment.`,
    h1: 'Septum Piercing in Bundaberg',
    sub: 'A septum piercing should sit level and pass through soft tissue, not hard cartilage. We check both before we start.',
  },
  'nose-piercing': {
    title: 'Nose Piercing in Bundaberg | Book The Tattoo House',
    description: `Nose piercing from ${from('nose-piercing')} with a sterile needle and starter stud included. Choose your side and placement with Shannon. Book in Bundaberg by appointment.`,
    h1: 'Nose Piercing in Bundaberg',
    sub: 'A nose piercing is a small change that sits at the centre of your face, so we mark it and check it in the mirror with you.',
  },
  'belly-button-piercing': {
    title: 'Belly Button Piercing | Book The Tattoo House QLD',
    description: `Belly button piercing from ${from('belly-button-piercing')} with a surgical steel curved barbell included. We check your anatomy standing and sitting. Book in Bundaberg today.`,
    h1: 'Belly Button Piercing in Bundaberg',
    sub: 'A belly button piercing depends on the shape of your navel. We check it while you stand and sit, then suggest what will heal well.',
  },
  'dermal-piercing': {
    title: 'Dermal Piercing in Bundaberg | Book The Tattoo House',
    description: `Dermal piercing from ${from('dermal-piercing')} for the chest, collarbone, back or hip. Honest advice on placement and lifespan. Book your visit in Bundaberg QLD.`,
    h1: 'Dermal Piercing in Bundaberg',
    sub: 'A dermal piercing sits flat on the skin with a small anchor underneath, for places a normal bar cannot go.',
  },
  'piercing-jewellery': {
    title: 'Piercing Jewellery & Downsizing | Book in Bundaberg',
    description: `Piercing jewellery fitted, changed or shortened by a professional, from ${from('piercing-jewellery')}. Book ear styling and downsizing by appointment in Bundaberg QLD.`,
    h1: 'Piercing Jewellery & Downsizing in Bundaberg',
    sub: 'The right piercing jewellery is the right length, shape and material for the stage of healing you are at.',
  },
};

export const SERVICE_GUIDES = {
  'black-and-grey-realism-tattoos': {
    eyebrow: 'Planning Your Piece',
    title: 'What Makes Good Black and Grey Realism Tattoos?',
    intro:
      'Good black and grey realism tattoos have true blacks, clean highlights and smooth steps between them. That contrast keeps the picture readable from across a room. Choose a clear photo, allow enough space for the shading, and pick a realism tattoo artist who can show you healed work.',
    cards: [
      ['How is it different from a colour realism tattoo?', 'A realism tattoo in colour uses hue to separate shapes. Black and grey relies only on light and dark, so the photo needs strong shadows. A realism tattoo artist may adjust the contrast before drawing the stencil.', '/services/realism-tattoo/', 'Compare realism tattoos'],
      ['Can it become a tattoo sleeve?', 'Yes. Black and grey suits a tattoo sleeve because separate images can be joined with smoke, clouds or soft shadow. Tell us about the full tattoo sleeve early, even if you only want to start with one part.', '/tattoo-studios-near-me/', 'See finished pieces'],
      ['Do you take clients from Melbourne?', 'Yes. If you want a black and grey tattoo in Melbourne from one of our artists, ask about a mobile visit. If you are looking for realism near me with realistic tattoo artists closer to home, we will say when a local studio is the simpler choice.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'realism-tattoo': {
    eyebrow: 'Choosing an Artist',
    title: 'How Do I Choose a Realism Tattoo Artist?',
    intro:
      'Look for a realism tattoo artist with several finished pieces in the subject you want. Check the eyes, edges and shadows, not only the size. A good realism tattoo keeps its shape from a distance, so ask how the artist will handle contrast as the skin ages.',
    cards: [
      ['Which subjects suit realism tattoos?', 'Pets, wildlife, statues, flowers and faces all work well. Realistic tattoo artists need one clear light source in the photo. If you are looking for animal tattoo artists near me, send photos taken at eye level.', '/services/portrait-tattoos/', 'See portrait tattoos'],
      ['Where can I find realism near me?', 'In Bundaberg, both Sami and Mikaela work in realism. For an animal realism tattoo artist near me, tell us which animal and which details matter, such as an ear marking or eye colour.', '/artists/mikaela-atkins-realism-tattoo-artist/', 'Meet Mikaela'],
      ['Can I book from Sydney or Melbourne?', 'Yes, by request. A realism tattoo in Sydney or a realism tattoo in Melbourne needs a full session and travel. For a hyper realism tattoo in Melbourne, flying to Bundaberg may cost less than a visit.', '/mobile-tattoo-artist-near-me/', 'Plan an interstate booking'],
    ],
  },
  'japanese-tattoo-artist': {
    eyebrow: 'Planning a Large Piece',
    title: 'What Should I Ask a Japanese Tattoo Artist?',
    intro:
      'Ask a Japanese tattoo artist how the design will flow around the body, how many sessions it needs and what each symbol means. In this style, wind, water and flowers are part of the story. The background is planned with the subject, not added at the end.',
    cards: [
      ['How do Japanese tattoo artists plan a sleeve?', 'Japanese tattoo artists usually map the full tattoo sleeve first, including where it stops at the wrist or elbow. Linework comes next, then shading and colour once the earlier session has healed.', '/preparing-for-a-tattoo/', 'Prepare for long sessions'],
      ['Do I need an irezumi tattoo artist?', 'An irezumi tattoo artist trains in the traditional Japanese form. We are not a traditional irezumi house. Mikaela and Shannon create custom work inspired by it, and will explain what is traditional and what is a modern choice.', '/artists/mikaela-atkins-realism-tattoo-artist/', 'Meet Mikaela'],
      ['Should I look for a Japan tattoo artist or a local one?', 'Some people travel to work with a Japan tattoo artist. A large piece needs several visits, so local help makes healing checks easier. If you want tattoo artists near me in Queensland, start with a design talk.', '/book-tattoo-studio-near-me/', 'Send your idea'],
    ],
  },
  'fine-line-tattoos': {
    eyebrow: 'Choosing an Artist',
    title: 'How Do I Get Fine Line Tattoos That Last?',
    intro:
      'Fine line tattoos last best when the design has space between lines, sits away from high-friction skin and is protected from sun. Choose a fine line tattoo artist who shows healed photos. Very small fine line tattoos may look sharp on the day but can blur as the skin settles.',
    cards: [
      ['What should I look for in fine line tattoo shops?', 'Fine line tattoo shops should show pieces that are months old, not only fresh ones. Ask fine line tattoo artists how deep they work and whether a touch-up is included if a line heals light.', '/tattoo-studios-near-me/', 'See finished work'],
      ['Can thin lines include shading?', 'Yes. A fine line realism tattoo mixes thin outlines with soft shadow. If you ask a tattoo artist for fine lines and shading together, allow a little more room and expect a slightly larger piece.', '/blog/fine-line-realism-tattoo-or-black-and-grey/', 'Compare both styles'],
      ['Can I book from Brisbane, the Gold Coast, Sydney or Adelaide?', 'Yes, by mobile request or by visiting us. For one small fine line tattoo in Brisbane or a fine line tattoo on the Gold Coast, the drive may suit you. A fine line tattoo in Sydney or a fine line tattoo in Adelaide is best shared with friends.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'american-traditional-tattoo-artists': {
    eyebrow: 'Choosing an Artist',
    title: 'What Should I Look for in American Traditional Tattoo Artists?',
    intro:
      'Look for American traditional tattoo artists whose outlines are even and whose colour is solid, with no patchy areas. The style is simple, so mistakes are easy to see. Good designs stay readable from a few metres away and use black to hold everything together.',
    cards: [
      ['Are there traditional tattoo artists near me in Bundaberg?', 'Yes. Shannon Cooney is our lead for this style. If you are comparing American traditional tattoo artists near me, ask to see roses, animals and script, because each one tests a different skill.', '/artists/shannon-cooney-piercers-near-me/', 'Meet Shannon'],
      ['How is neo-traditional different?', 'It keeps the bold outline but adds more colours, finer detail and softer shading. If you want neo traditional tattoo artists near me, Mikaela works in that style and can show you both side by side.', '/artists/mikaela-atkins-realism-tattoo-artist/', 'Meet Mikaela'],
      ['Can I book from Sydney or Melbourne?', 'Yes. If you want an American traditional tattoo artist in Sydney or a traditional tattoo artist in Melbourne, ask about a mobile visit. Traditional tattoo artists can often finish one medium design in a single session.', '/flash-tattoo/', 'See flash designs'],
    ],
  },
  'oriental-tattoo': {
    eyebrow: 'Meaning & Style',
    title: 'What Should I Know Before Getting an Oriental Tattoo?',
    intro:
      'Before getting an oriental tattoo, learn where the image comes from and what it means. Dragons, tigers, masks and characters carry different stories in China, Japan, Korea and Tibet. We talk through the source with you, so the design is respectful and says what you intend.',
    cards: [
      ['Is an Asian tattoo the same as a Japanese one?', 'No. An Asian tattoo can draw on many cultures, while Japanese work follows its own rules for background and flow. If you want Japanese traditional tattoo artists near me, see that page first.', '/services/japanese-tattoo-artist/', 'Compare Japanese tattoos'],
      ['Do I need a traditional Chinese tattoo artist for characters?', 'Not always, but the characters must be right. Ask a fluent reader to check the meaning before your oriental tattoo is booked. A traditional Chinese tattoo artist or calligrapher can also advise on brush style.', '/services/script-tattoo/', 'See script and lettering'],
      ['Can this style fill a tattoo sleeve?', 'Yes. An oriental tattoo with dragons and clouds wraps well around an arm. An irezumi tattoo artist would use a set background for a tattoo sleeve, while a fusion piece gives you more freedom.', '/book-tattoo-studio-near-me/', 'Talk through your idea'],
    ],
  },
  'script-tattoo': {
    eyebrow: 'Words & Placement',
    title: 'How Do I Make Sure My Script Tattoo Stays Readable?',
    intro:
      'Give a script tattoo enough height and space. Loops in letters such as e, a and o can close as ink settles, so tiny writing is a risk. Pick a clear style, check the spelling twice, and read the stencil in a mirror and in a photo before we begin.',
    cards: [
      ['Should I choose a fine line tattoo artist for script?', 'For light handwriting, yes. A fine line tattoo artist can keep the strokes thin and even. Bold blackletter needs a different approach, so tell us which look you prefer.', '/services/fine-line-tattoos/', 'See fine line tattoos'],
      ['What affects the tattoo price for words?', `Length, height and detail matter most. A script tattoo starts from ${from('script-tattoo')}. A short name takes less time than a full verse, and decorative capitals add to the tattoo price.`, '/tattoo-near-me/', 'Compare tattoo prices'],
      ['Do you work with clients from Melbourne?', 'Yes, by mobile request. If you are comparing the best script tattoo artists in Melbourne or need a calligraphy tattoo artist in Melbourne, check healed lettering first. Good tattoo artists near me should offer the same proof.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'anime-tattoo-studios-near-me': {
    eyebrow: 'Finding the Right Artist',
    title: 'How Do I Compare Anime Tattoo Studios Near Me?',
    intro:
      'When comparing anime tattoo studios near me, check three things: smooth linework, faces that stay on model and even colour. Then ask how the artist will turn a flat frame into a design that fits your arm or leg. Bring the exact episode, panel or artwork you love.',
    cards: [
      ['What do good anime tattoo artists near me need?', 'Anime tattoo artists need sharp reference images. Send the character, the scene and two or three alternatives. If you are looking for anime tattoo artists near me in Bundaberg, Mikaela and Shannon both take these briefs.', '/tattoo-artists-near-me/', 'Meet the artists'],
      ['Do I need an anime tattoo specialist?', 'For a complex colour scene, experience matters. An anime tattooist near me or an anime tattoo specialist should be able to explain which details to simplify. Anime tattoo shops near me may show fan art, so ask who tattooed it.', '/services/colour-tattoo/', 'See colour tattoos'],
      ['Can I book from Sydney or Melbourne?', 'Yes, by request. For an anime tattoo artist in Melbourne or an anime tattoo artist in Sydney, a group booking spreads the travel cost. Tell us how many pieces you want done.', '/mobile-tattoo-artist/', 'Ask about a visit'],
    ],
  },
  'illustrative-tattoo': {
    eyebrow: 'Comparing Styles',
    title: 'How Does an Illustrative Tattoo Compare With Other Styles?',
    intro:
      'An illustrative tattoo looks like a drawing. You can see the lines, hatching or stippling, much like a book plate or etching. It sits between realism and traditional work, which gives you plenty of freedom to mix plants, animals, buildings and imagined scenes.',
    cards: [
      ['Illustrative vs realism tattoo: which should I choose?', 'Choose realism when it must look like a photo. Choose illustrative when mood and story matter more. On illustrative vs realism tattoo ageing, clear lines help an illustrative piece stay readable.', '/services/realism-tattoo/', 'See realism tattoos'],
      ['What about illustrative vs neo traditional tattoo work?', 'Neo-traditional uses bold outlines and rich colour. Illustrative vs neo traditional tattoo choices often come down to line weight: finer and sketch-like, or thicker and more graphic.', '/services/american-traditional-tattoo-artists/', 'See traditional tattoos'],
      ['How do I choose illustrative tattoo artists?', 'Illustrative tattoo artists should show original drawings as well as tattoos. For darker work, look at illustrative blackwork tattoo artists. If you want an illustrative tattoo in Melbourne, ask us about travel.', '/artists/sami-grace-atkins-fine-line-tattoo-artist/', 'Meet Sami'],
    ],
  },
  'portrait-tattoos': {
    eyebrow: 'Choosing an Artist',
    title: 'Who Should I Trust With Portrait Tattoos?',
    intro:
      'Trust portrait tattoos to someone who can show you the photo and the finished tattoo together. Compare the eyes, mouth and jaw, because small shifts change a likeness. Ask how large the face must be. If an artist agrees to a very tiny portrait, ask to see one healed.',
    cards: [
      ['Can you do pets as well as people?', 'Yes. Animal tattoo artists near me should ask about markings, ear shape and expression. For pet portrait tattoos, send a sharp photo in natural light, plus a few others that show your pet’s character.', '/services/realism-tattoo/', 'See realism tattoos'],
      ['Realistic tattoo artists or a portrait specialist?', 'Realistic tattoo artists often do both, but faces are less forgiving than objects. A realism tattoo artist who does portrait tattoos regularly will talk about contrast and size before price.', '/tattoo-artists-near-me/', 'Meet the artists'],
      ['How do I compare artists around Australia?', 'Titles such as best portrait tattoo artist in Australia are opinions. Whether you want the best portrait tattoo artist in Melbourne or the best portrait tattoo artist in Sydney, judge healed portrait tattoos and clear communication.', '/tattoo-studios-near-me/', 'Judge our work'],
    ],
  },
  'micro-realism-tattoo': {
    eyebrow: 'Size & Detail',
    title: 'How Small Can a Micro Realism Tattoo Be?',
    intro:
      'A micro realism tattoo can be a few centimetres wide, but the subject sets the limit. A single flower or paw can go smaller than a face with a background. We may remove detail or increase the size slightly, so the shading does not merge as it heals.',
    cards: [
      ['Where can I get micro realism tattoos near me?', 'In Bundaberg, Sami takes most of these briefs. If you are comparing micro realism tattoos near me, ask for photos at actual size, because close-ups can hide how small the piece is.', '/artists/sami-grace-atkins-fine-line-tattoo-artist/', 'Meet Sami'],
      ['How is it different from fine line work?', 'Fine line tattoo artists lead with the outline. Micro realism builds form with shading. A fine line realism tattoo sits in the middle, with thin edges and light tone.', '/services/fine-line-tattoos/', 'See fine line tattoos'],
      ['Can I book a micro realism tattoo in Sydney?', 'Ask us about a mobile visit. The best micro realism tattoo artists plan carefully, so allow time for design. Larger realism tattoos usually make better use of the travel cost.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'colour-tattoo': {
    eyebrow: 'Colour That Lasts',
    title: 'How Do I Keep a Colour Tattoo Looking Bright?',
    intro:
      'Keep a colour tattoo bright by healing it gently, moisturising and using SPF 50+ sunscreen every time it sees the sun. Strong black or dark tones underneath also help, because they hold the shape if lighter colours soften. A touch-up can refresh a faded colour tattoo later.',
    cards: [
      ['Does colour work for realism tattoos?', 'Yes. Realism tattoos in colour suit flowers, birds and portraits with warm light. If you are searching for realism near me, look for realistic tattoo artists who show healed colour as well as fresh.', '/services/realism-tattoo/', 'See realism tattoos'],
      ['Can I mix colour and black in one tattoo sleeve?', 'Yes. Many people keep most of a tattoo sleeve in black and grey, with one colour to lead the eye. Plan the palette for the whole arm before the first colour tattoo session.', '/tattoo-studios-near-me/', 'See finished work'],
      ['Do you travel for a colour realism tattoo in Melbourne?', 'By request. Mikaela leads our colour realism. Compare tattoo artists near me first if you only want a small piece, because travel is quoted on top.', '/artists/mikaela-atkins-realism-tattoo-artist/', 'Meet Mikaela'],
    ],
  },
  'cover-up-tattoo-artist': {
    eyebrow: 'Planning a Cover-Up',
    title: 'What Does a Cover Up Tattoo Artist Need to Know?',
    intro:
      'A cover up tattoo artist needs a clear, straight photo in daylight, the size of the old tattoo and how long you have had it. Raised scars, heavy black and past laser sessions all matter. With that, we can tell you what may work before you pay a deposit.',
    cards: [
      ['How do I find good cover up tattoo artists near me?', 'Good cover up tattoo artists near me should show before and after photos taken in the same light. Cover up tattoo artists should also say no when a design will not hide the old ink.', '/artists/shannon-cooney-piercers-near-me/', 'Meet Shannon'],
      ['Can I get a tattoo cover up sleeve?', 'Often, yes. A tattoo cover up sleeve gives more room to move dark areas over old work. A tattoo cover up artist will place the busiest parts of the design where the old lines are.', '/services/japanese-tattoo-artist/', 'See sleeve styles'],
      ['Do you see clients from the Gold Coast or Sydney?', 'Yes. For a tattoo cover up on the Gold Coast or a cover up tattoo in Sydney, send photos first. A cover up artist can rule options in or out online before anyone travels.', '/contact-tattoo-shop-bundaberg/', 'Send us a photo'],
    ],
  },
  'custom-tattoo-artist': {
    eyebrow: 'From Idea to Design',
    title: 'What Does a Custom Tattoo Artist Do?',
    intro:
      'A custom tattoo artist listens to your idea, suggests a style and size, and draws a design for your body. You see it and can ask for changes before the stencil goes on. It takes longer than choosing flash, but the result is yours and is not reused.',
    cards: [
      ['How do I choose a custom tattoo artist near me?', 'Look at whether their designs differ from client to client. Custom tattoo artists near me should ask questions before giving a quote. In Bundaberg, all three of our artists take custom briefs.', '/tattoo-artists-near-me/', 'Meet the artists'],
      ['What do custom tattoo design artists need from me?', 'Custom tattoo design artists need the subject, placement, size and two to four references. For a tattoo artist, custom design work is easier when you explain what you like about each picture.', '/book-tattoo-studio-near-me/', 'Send your brief'],
      ['Can you design for clients in Brisbane or Melbourne?', 'Yes, by request. Unlike tattoo designers in Brisbane who only draw, we design and tattoo the piece. If you want a custom tattoo artist in Melbourne, we quote travel before you commit.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'ear-lobe-piercing': {
    eyebrow: 'Before You Book',
    title: 'What Does a Lobe Piercing Involve?',
    intro:
      'It takes a few minutes. We clean the ear, mark both sides, let you check them in the mirror, and pierce with a sterile single-use needle. The starter jewellery goes in straight away, with a little extra length to allow for swelling.',
    cards: [
      ['What is the ear piercing price?', `Our ear piercing price for lobes starts from ${from('ear-lobe-piercing')}, including surgical steel jewellery. The earring piercing price changes if you choose titanium or gold, or add more placements.`, '/piercing-studio-near-me/', 'See the full menu'],
      ['Is ear piercing with flat back jewellery better?', 'Ear piercing with flat back studs is often more comfortable, because there is no butterfly to press into your neck. Ask which ear piercing jewellery suits your lobes and how you sleep.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Is there an ear piercing service near me?', 'If you are close to Bundaberg, yes. For ears piercing near me, book at 75 Bourbong St. For ear piercing in Brisbane or other ear piercings away from the studio, ask about a mobile group visit.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'helix-cartilage-piercings': {
    eyebrow: 'Placement & Jewellery',
    title: 'Which Helix Cartilage Piercings Suit My Ear?',
    intro:
      'It depends on your ear rim. Helix cartilage piercings need a clear fold with enough room for the jewellery. A standard helix suits most ears, while forward and stacked placements need more space. We mark the options, so you can see them before you decide.',
    cards: [
      ['What are the main helix styles?', 'A helix ear piercing sits on the outer rim. Piercing the forward helix places it near the face. A vertical helix piercing uses a bar along the rim, and a floating helix hides the lower end of the bar.', '/piercing-studio-near-me/', 'Compare placements'],
      ['What helix piercing jewellery should I start with?', 'Start with a flat-back stud. Hoops move too much while healing. Once it has settled, a gold helix piercing ring or other cartilage jewellery can be fitted to the right diameter.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Is an industrial the same thing?', 'No. A body piercing industrial bar joins two cartilage points in the upper ear. It costs $65 and needs both holes lined up exactly, so anatomy matters even more.', '/book-tattoo-studio-near-me/', 'Book a placement check'],
    ],
  },
  'conch-piercings': {
    eyebrow: 'Placement & Jewellery',
    title: 'What Jewellery Works Best for Conch Piercings?',
    intro:
      'New conch piercings do best with a straight flat-back stud, because it moves less than a ring. Once healed, you can change to a hoop that wraps the ear edge. For healed conch piercings, the diameter must match your ear, so have it measured instead of guessing online.',
    cards: [
      ['When can I switch to a conch hoop?', 'Wait until conch piercings are fully healed, which often takes six to nine months or more. A conch hoop or conch ring piercing puts more pressure on the channel if you change too early.', '/blog/tattoo-healing-process-days-1-to-42/', 'Read healing advice'],
      ['How do I choose a conch piercing bar?', 'The conch piercing bar should leave space for swelling at first, then be shortened. A single conch earring with a flat disc or a small gem sits neatly in the bowl of the ear and suits most conch piercings.', '/services/piercing-jewellery/', 'Book a downsize'],
      ['What conch jewellery is available in Australia?', 'Conch jewellery in Australia comes in surgical steel, implant-grade titanium and solid gold. When buying conch ear piercing jewelry online, check the gauge, length and material first.', '/contact-tattoo-shop-bundaberg/', 'Ask about sizing'],
    ],
  },
  'daith-piercing': {
    eyebrow: 'Jewellery & Fit',
    title: 'What Should I Know Before a Daith Piercing?',
    intro:
      'It needs enough cartilage in the inner fold to hold jewellery. Not every ear has it, so we check first. It can feel tighter than a lobe piercing and takes months to heal. In-ear headphones may be uncomfortable for the first weeks.',
    cards: [
      ['What daith piercing jewellery do you use?', 'We start with a ring or curved barbell in surgical steel. Rings for daith piercing should match the curve of your fold. Later, a daith ring with a hinge is easier to change.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Can I wear daith earrings straight away?', 'Keep the starter piece in until healed. Decorative daith earrings and other daith piercing earrings can catch hair or bedding, which slows healing.', '/tattoo-aftercare/', 'Read aftercare advice'],
      ['Is a daith rook piercing one or two piercings?', 'Two. The daith is the inner fold above the ear canal, and the rook is the ridge above it. People who ask for a daith rook piercing usually want both, often spaced over separate visits.', '/piercing-studio-near-me/', 'Compare placements'],
    ],
  },
  'septum-piercing': {
    eyebrow: 'Placement & Jewellery',
    title: 'How Is a Septum Piercing Done?',
    intro:
      'We find the thin, soft area in front of the hard cartilage, mark it and check that it is level. A sterile needle passes through quickly and the jewellery follows. Watering eyes are normal. Most people describe pressure more than sharp pain.',
    cards: [
      ['What septum jewellery should I start with?', 'A circular barbell is the usual choice, because it can be flipped up. Septum rings that close fully look neat, but they are easier to fit once the piercing for the septum has healed.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Can I wear a gold septum ring?', 'Yes, once healed, or as an upgrade if we have your size. Choose solid gold over plated metal. A gold septum ring that is too heavy can pull, so check the gauge.', '/contact-tattoo-shop-bundaberg/', 'Ask about upgrades'],
      ['Are septum piercings right for every nose?', 'Not always. A deviated septum can make jewellery sit at an angle. A septum nose piercing should follow your anatomy, and nose rings for a septum can be chosen to balance it.', '/services/nose-piercing/', 'Compare nostril piercing'],
    ],
  },
  'nose-piercing': {
    eyebrow: 'Cost & Jewellery',
    title: 'What Is the Nose Piercing Cost?',
    intro: `Our nose piercing cost starts from ${from('nose-piercing')}, including a starter stud and aftercare advice. A gold or titanium upgrade costs more. The nose piercing price does not change with the side you choose, and we mark the spot with you before the needle comes out.`,
    cards: [
      ['Should I start with a stud or nose rings?', 'Start with a stud. A nose stud piercing moves less, so it settles sooner. Nose rings can be fitted later, once the nose piercing has healed and we can measure the right size.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['What nose piercing jewellery is safest?', 'Choose implant-grade titanium, surgical steel or solid gold from a trusted supplier. A gold nose stud with plating can wear off and irritate the skin.', '/tattoo-aftercare/', 'Read aftercare advice'],
      ['Can I have two nose piercings?', 'Yes. Paired or double nose piercings need careful spacing. We may suggest healing one side first, so you always have a comfortable side to sleep on.', '/services/septum-piercing/', 'See septum piercing'],
    ],
  },
  'belly-button-piercing': {
    eyebrow: 'Fit & Healing',
    title: 'Will a Belly Button Piercing Suit Me?',
    intro:
      'A belly button piercing suits you if there is a clear fold of skin that stays open when you sit. If your navel closes when you bend, a standard bar may press and heal poorly. We check this first and will tell you if another option is better.',
    cards: [
      ['What is a floating navel piercing?', 'A floating navel piercing uses a small flat end inside the navel instead of a large gem. It suits people whose navel folds in when they sit, where a normal belly piercing may be pushed out.', '/book-tattoo-studio-near-me/', 'Book an anatomy check'],
      ['What belly button jewellery can I wear?', 'Start with a plain curved barbell. Save long or dangling belly button jewellery until it has healed, because belly piercings catch on waistbands and towels.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Where can I get a belly button piercing near me?', 'In Bundaberg, book with Shannon at 75 Bourbong St. If you want belly piercing near me but live further away, a mobile visit can include a navel piercing with other work.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  'dermal-piercing': {
    eyebrow: 'Placement & Lifespan',
    title: 'How Long Does a Dermal Piercing Last?',
    intro:
      'A dermal piercing can last for years, but it is not permanent. The body may slowly push the anchor out, especially where clothing rubs. Flat, low-movement areas such as the upper chest usually do better. We remove an anchor early if it starts to lift, which helps limit scarring.',
    cards: [
      ['Can I change dermal piercing jewellery?', 'Yes, only the top. The anchor stays under the skin and the dermal jewellery screws on. Have us do the first dermal jewellery change, because twisting too soon can loosen it.', '/services/piercing-jewellery/', 'See jewellery fitting'],
      ['Where can I get a microdermal piercing near me?', `At our Bundaberg studio, from ${from('dermal-piercing')}. If you are looking for a microdermal piercing near me, ask the piercer how they place the anchor and how they remove one.`, '/artists/shannon-cooney-piercers-near-me/', 'Meet Shannon'],
      ['Which dermal piercings heal best?', 'Dermal piercings on the chest, collarbone and hip are common choices. Keep dermal body jewelry low and flat, and tell us about sport, uniforms or bra straps before you pick a spot.', '/book-tattoo-studio-near-me/', 'Discuss placement'],
    ],
  },
  'piercing-jewellery': {
    eyebrow: 'Choosing Jewellery',
    title: 'How Do I Choose Piercing Jewellery That Fits?',
    intro:
      'Choose piercing jewellery by gauge, length and material before style. The post must match the hole and leave no large gap once swelling has gone. We measure in person, because a small difference can cause rubbing, and we fit it with clean tools.',
    cards: [
      ['Which metal is best in Australia?', 'For piercing jewellery in Australia, look for implant-grade titanium, surgical steel or solid gold. Check that body piercing jewellery in Australia lists the exact grade. Avoid plated pieces in a new piercing.', '/piercing-studio-near-me/', 'See the piercing menu'],
      ['Can you style a whole ear?', 'Yes. Bring your ear piercing jewellery and we will plan the balance. Helix piercing jewellery and conch jewellery look best when the sizes step down toward the top of the ear.', '/services/helix-cartilage-piercings/', 'See helix options'],
      ['Do you fit nose and navel pieces?', 'Yes. We can fit septum jewellery and belly button jewellery if the piercing is healed enough and the piece is a safe material. If not, we will explain what to wait for.', '/services/septum-piercing/', 'See septum piercing'],
    ],
  },
};
