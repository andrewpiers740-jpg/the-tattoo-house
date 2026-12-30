// Search-led copy for each page, following docs/keywords/keyword-map.md.
// Cards are [question, answer, link target, link text]. Prices are read from the service data.
import { ALL_DETAILED_SERVICES } from './servicesData';
import { SERVICE_GUIDES } from './serviceGuides';

const from = (slug) => `$${ALL_DETAILED_SERVICES.find((s) => s.slug === slug).priceFrom}`;

const MAIN_GUIDES = {
  '/tattoo-near-me/': {
    eyebrow: 'Prices & Booking',
    title: 'How Much Is a Tattoo Near Me?',
    intro: `The tattoo price depends on size, detail, placement and time. For a tattoo near me in Bundaberg, our small fine line and lettering work starts from ${from('fine-line-tattoos')}, custom designs from ${from('custom-tattoo-artist')} and realism from ${from('realism-tattoo')}. Send your idea and we will quote it before you pay a deposit.`,
    cards: [
      ['How do I compare tattoos and prices?', 'Compare like with like. For any tattoo near me, ask what the quoted tattoo cost includes: design time, the session itself and any touch-up. Our starting tattoo prices are shown on each style page, and larger pieces are priced by the session or full day.', '/faq-how-much-do-tattoos-cost/', 'Read the price questions'],
      ['Which tattoo places near me do my style?', 'Look for finished work in the same style, not just a long list of services. We offer 14 styles across three artists, from fine line and script to realism, Japanese and cover-ups, so your brief goes to someone who works that way often.', '/tattoo-studios-near-me/', 'See finished Bundaberg tattoos'],
      ['How do I choose a tattooist near me?', 'Match the tattooist to the design, then check healed photos, hygiene and reviews. If you are unsure who suits your idea, leave the artist choice open on the booking form and we will suggest one.', '/tattoo-artists-near-me/', 'Meet the artists'],
      ['Can I get tattoos near me without an appointment?', 'Not at our studio. Every tattoo is booked ahead so your artist can prepare the design. Send your size, placement and reference photos, and we will review the brief within 24 to 48 hours.', '/book-tattoo-studio-near-me/', 'Send your brief'],
    ],
  },
  '/piercing-studio-near-me/': {
    eyebrow: 'Choosing a Piercer',
    title: 'What Should I Look for in a Piercing Studio Near Me?',
    intro:
      'A good piercing studio near me should use single-use needles, sterile jewellery and a private room, and should check your anatomy before piercing. In Bundaberg, we pierce by appointment at 75 Bourbong St with surgical steel jewellery included and titanium upgrades available.',
    cards: [
      ['What is the ear piercing price?', `Our ear lobe piercings start from ${from('ear-lobe-piercing')}, with the starter jewellery included. A body piercing industrial placement is $65 because it uses one bar through two points. The full menu above lists each placement, so you know the cost before you book.`, '/services/ear-lobe-piercing/', 'See ear lobe piercing'],
      ['Is a piercing shop near me safer than a piercing gun?', 'Piercing guns push a blunt stud through the skin and cannot be fully sterilised. We only use sterile, single-use needles. If you are comparing piercing shops close to me, ask what they use and how they sterilise jewellery.', '/about-the-tattoo-house/', 'Read about our studio'],
      ['Who are the piercers near me in Bundaberg?', 'Shannon Cooney leads body piercing at The Tattoo House and covers ears, nose, navel, surface and dermal work. Shannon will look at your anatomy first and tell you if a different placement would heal better.', '/artists/shannon-cooney-piercers-near-me/', 'Meet Shannon'],
      ['Do you offer an ear piercing service near me for under 18s?', 'Yes, for eligible minor piercings. A parent or legal guardian must attend in person, bring matching ID and give written consent. Body piercing near me for adults needs current photo ID as well.', '/book-tattoo-studio-near-me/', 'Book a piercing'],
    ],
  },
  '/body-piercing-and-tattoo-near-me/': {
    eyebrow: 'One Studio, Both Services',
    title: 'Can I Get Body Piercing and Tattoo Near Me in One Visit?',
    intro:
      'Yes. The Tattoo House does both at 75 Bourbong St, Bundaberg. Tell us about both on one booking request, and we will plan the order and timing so each area can heal comfortably.',
    cards: [
      ['How do tattoo studios differ from tattoo places that do everything?', 'Tattoo studios usually match each brief to an artist who works in that style. We do the same across 14 tattoo styles. You see the starting price and examples for each one before you choose.', '/tattoo-near-me/', 'Browse tattoo styles'],
      ['Which piercing places near me offer full aftercare?', `Ask whether checks and downsizing are available. We fit shorter posts once swelling settles, from ${from('piercing-jewellery')}. People often search for piercing areas near me when they mean placements, so our menu lists ear, nose and body options separately.`, '/piercing-studio-near-me/', 'See the piercing menu'],
      ['Which tattoo places near me can plan a tattoo sleeve?', 'A tattoo sleeve needs one plan for the whole arm, even if it is done over several sessions. Our artists map the background and flow first, then book the work in stages.', '/services/japanese-tattoo-artist/', 'See Japanese sleeves'],
      ['Is there a tattoo parlour near me that travels?', 'We do. If you cannot reach Bundaberg, our artists offer mobile appointments Australia-wide, with travel quoted for your location before you confirm.', '/mobile-tattoo-artist/', 'See mobile bookings'],
    ],
  },
  '/tattoo-artists-near-me/': {
    eyebrow: 'Finding Your Artist',
    title: 'How Do I Find Good Tattoo Artists Near Me?',
    intro:
      'To get the right tattoo, tattoo artist choice matters most. Start with the style you want and look for clean lines, smooth shading and healed results in it. At The Tattoo House in Bundaberg, three resident artists cover different styles, so the right person depends on your design.',
    cards: [
      ['Which tattooist near me is right for my idea?', 'Choose Sami for fine line and black and grey realism, Mikaela for colour realism and Japanese fusion, and Shannon for American traditional, blackwork, cover-ups and piercing. If your idea crosses styles, ask us.', '/tattoo-studios-near-me/', 'Compare their work'],
      ['What do great tattoo artists near me ask first?', 'Expect questions about size, placement, skin, budget and what the design means to you. They will also tell you when a detail is too small to age well, even if that means changing the plan.', '/preparing-for-a-tattoo/', 'Prepare your brief'],
      ['How do I compare the best tattooists near me?', 'Read recent reviews, look at more than one photo of the same style, and ask about hygiene and touch-ups. Bundaberg tattoo artists with a clear booking process make it easier to know what happens next.', '/about-the-tattoo-house/', 'About the studio'],
      ['Can I book a mobile tattoo artist?', 'Yes. All three artists can take mobile appointments around Australia, subject to dates and travel. If you also need piercers near me, tell us and we will plan both.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  '/tattoo-studios-near-me/': {
    eyebrow: 'Judging a Portfolio',
    title: 'How Do I Judge Tattoo Studios Near Me by Their Photos?',
    intro:
      'When you compare tattoo studios near me, zoom in. Lines should be even, shading should fade smoothly, and the design should sit well on the body. Look for several pieces in the style you want, because one strong photo does not show consistency.',
    cards: [
      ['Where can I see realism near me?', 'This gallery includes realism tattoos of animals, portraits and statues, in black and grey and in colour. Look at the eyes, fur and skin tones, because small errors show there first.', '/services/realism-tattoo/', 'See realism tattoos'],
      ['What makes the best tattoo for me?', 'The best tattoo is one that fits your body, your taste and the size you can commit to. Save two or three pieces you like from this page and tell us what you like about each one.', '/book-tattoo-studio-near-me/', 'Send your favourites'],
      ['How do I plan a colour tattoo or tattoo sleeve?', 'A colour tattoo needs strong contrast to stay readable, and a tattoo sleeve needs a plan for the whole arm. Use the filters to compare both, then ask for a session estimate.', '/services/colour-tattoo/', 'See colour work'],
      ['Are these all Bundaberg tattoos?', 'The tattoos shown here come from The Tattoo House portfolio. Piercing photos marked as reference are examples of a placement. If you are looking for tattoos near me in a certain style, ask to see more.', '/contact-tattoo-shop-bundaberg/', 'Ask to see more'],
    ],
  },
  '/book-tattoo-studio-near-me/': {
    eyebrow: 'Before You Book',
    title: 'How Do I Book a Tattoo Studio Near Me?',
    intro:
      'To book a tattoo studio near me, send four details: your idea, the size, the placement and two or three reference photos. At The Tattoo House we review each request within 24 to 48 hours, confirm the tattoo price and date, then email payment details for your $300 deposit.',
    cards: [
      ['Which studio tattoo near me takes online requests?', 'We do. Use the form on this page at any time, even when the studio is closed. A request is not a confirmed booking until we have agreed the date and received your deposit.', '/refund-policy/', 'Read the deposit rules'],
      ['How do I tell good tattoo shops near me from the rest?', 'Recommended tattoo shops near me should be happy to explain hygiene, pricing, touch-ups and cancellation before you pay. Ours are written down, so you can read them first.', '/about-the-tattoo-house/', 'See how we work'],
      ['Can I use this form for an ear piercing service near me?', `Yes. Choose piercing, pick the placement and add any allergies or ID questions. Ear lobes start from ${from('ear-lobe-piercing')}. Like other piercing places near me that see minors, we need a parent or guardian there.`, '/piercing-studio-near-me/', 'See piercing prices'],
      ['What if I need a tattoo place near me at short notice?', 'Send your request with a few dates that work. We book Monday, Tuesday, Thursday and Friday between 9:30 AM and 2:30 PM, and will offer the closest time we have. Walk-ins are not available.', '/contact-tattoo-shop-bundaberg/', 'Contact the studio'],
    ],
  },
  '/contact-tattoo-shop-bundaberg/': {
    eyebrow: 'Finding Us',
    title: 'Where Is the Tattoo Shop in Bundaberg?',
    intro:
      'The Tattoo House is a tattoo shop in Bundaberg at 75 Bourbong St, in the CBD. We are open by appointment on Monday, Tuesday, Thursday and Friday from 9:30 AM to 2:30 PM. Call, message on WhatsApp or use the form, and please book before you visit.',
    cards: [
      ['What sets Bundaberg tattoo shops apart?', 'When you compare Bundaberg tattoo shops, ask who will do the work, how the design is agreed and what happens if you need to move the date. We answer all three before you pay anything.', '/faq-how-much-do-tattoos-cost/', 'Read common questions'],
      ['Is there a tattoo parlour near me with parking details?', 'Use the map and directions link on our home page to plan your trip. If you need help with access or mobility, message The Tattoo House Bundaberg before your appointment.', '/', 'See the map'],
      ['Which Bundaberg tattoo places do piercings too?', 'We do. If you need body piercing near me as well as a tattoo place near me, both are done at the same address by appointment.', '/piercing-studio-near-me/', 'See the piercing menu'],
    ],
  },
  '/about-the-tattoo-house/': {
    eyebrow: 'Why People Choose Us',
    title: 'What Makes The Tattoo House Different?',
    intro:
      'The Tattoo House is a private, appointment-only studio in Bundaberg, opened in 2022. Each client works with one artist, agrees the design and price before the session, and is never rushed for a walk-in. Clients rate us 4.9 out of 5 from 425 reviews.',
    cards: [
      ['How do I find top rated tattoo shops near me?', 'Read the detail in reviews, not only the score. Comments about communication, cleanliness and healing tell you more. You can read ours on the home page before you decide.', '/', 'Read our reviews'],
      ['Who are the Bundaberg tattoo artists here?', 'Sami Grace Atkins, Mikaela Atkins and Shannon Cooney. Between them they cover fine line, realism, Japanese, traditional, cover-ups and piercing, so most Bundaberg tattoos can be planned in one studio.', '/tattoo-artists-near-me/', 'Meet the artists'],
      ['Are the best tattoo shops near me always the biggest?', 'No. Tattoo studios of any size can do careful work. When you compare Bundaberg tattoo artists, what matters is the work, the hygiene and whether you are given time to change the design. The Tattoo House Bundaberg has three resident artists.', '/tattoo-studios-near-me/', 'See Bundaberg tattoos'],
    ],
  },
  '/mobile-tattoo-artist/': {
    eyebrow: 'Mobile Bookings',
    title: 'How Does a Mobile Tattoo Artist Work?',
    intro:
      'Your artist brings the equipment to you and sets up a clean workspace at your home, hotel or private suite. Our artists do this Australia-wide by appointment. We agree the design and check the space first, then quote the tattoo and the travel separately.',
    cards: [
      ['What does a mobile tattoo studio need?', 'A clean, well-lit room with space for a portable bed, a power point, hand-washing facilities and a surface we can wipe down. A mobile tattoo shop setup uses the same single-use needles and barriers as our studio.', '/blog/mobile-tattoo-artist-services-australia-wide/', 'Read the mobile guide'],
      ['Can I book a mobile tattoo artist in Melbourne or Sydney?', 'Yes, by request. A mobile tattoo artist in Sydney or Melbourne needs flights and accommodation, so grouping two or more people on the same visit usually makes better sense.', '/book-tattoo-studio-near-me/', 'Request a visit'],
      ['Do you travel to Adelaide and Perth?', 'We can. For a mobile tattoo artist in Adelaide or a mobile tattoo artist in Perth, send your suburb, dates and design early. Interstate trips take longer to plan, and state rules can differ, so we confirm the details first.', '/mobile-tattoo-artist-near-me/', 'See tour information'],
      ['Can I hire a mobile tattoo artist for a wedding?', 'Ask us well before the date. Small designs suit a wedding or group event best. Everyone must be 18 or over, sober and carrying photo ID.', '/contact-tattoo-shop-bundaberg/', 'Ask about an event'],
    ],
  },
  '/mobile-tattoo-artist-near-me/': {
    eyebrow: 'Interstate Clients',
    title: 'How Do I Find a Mobile Tattoo Artist Near Me?',
    intro:
      'If you live outside Bundaberg, send your suburb, preferred dates and design. We check whether a planned trip passes your area, or quote a separate visit. Your date is only held once we confirm it and receive the deposit.',
    cards: [
      ['Can I see your artists in Brisbane or Melbourne?', 'We are based in Bundaberg, but both cities are on our planned 2027 tour. If you are comparing tattoo artists in Brisbane or tattoo artists in Melbourne, we are an option when a private visit suits you better.', '/mobile-tattoo-artist/', 'How visits work'],
      ['Do you visit Perth, Adelaide or Darwin?', 'All three are planned stops for 2027. Outside those dates, travel is a real cost if you want our tattoo artists in Perth, our tattoo artists in Adelaide or a tattoo in Darwin, so larger pieces and shared visits are the best fit.', '/book-tattoo-studio-near-me/', 'Send your location'],
      ['What about a mobile tattoo artist in Sydney or a tattooist in Hobart?', 'Sydney and Hobart are both on the 2027 list. Tell us your city and how many people want work done. We will let you know honestly if a local studio would be simpler and cheaper for a small design.', '/contact-tattoo-shop-bundaberg/', 'Ask us first'],
    ],
  },
  '/tattoo-ideas-and-meanings/': {
    eyebrow: 'Ideas & Meanings',
    title: 'Where Do I Start With Tattoo Ideas and Meanings?',
    intro:
      'Start with the subject, then check what it means to you. Tattoo ideas and meanings are personal: a wolf can stand for family or independence, and a rose for love or loss. Pick a symbol you would still like without the story, then choose a style that suits it.',
    cards: [
      ['What is the best first tattoo?', 'The best first tattoo is usually small to medium, simple and somewhere easy to look after. The best place for a first tattoo is often the outer arm or calf, where the skin is firm and healing is easier.', '/your-first-tattoo/', 'Read the first tattoo guide'],
      ['What tattoo cost should I plan for?', `Our tattoo price starts from ${from('fine-line-tattoos')} for small fine line work and rises with size and detail. Set a budget before you choose the design, and tell the artist what it is.`, '/faq-how-much-do-tattoos-cost/', 'Read about prices'],
      ['What is the best cream for tattoos?', 'Most people do well with a plain, fragrance-free moisturiser in a very thin layer. Your artist will tell you what suits your skin and when to start using it.', '/tattoo-aftercare/', 'Read the aftercare guide'],
      ['Do I need a fine line tattoo artist for small ideas?', 'For thin lines, yes. A fine line tattoo artist knows how small a detail can go before it blurs, and may suggest a slightly larger size so it lasts.', '/artists/sami-grace-atkins-fine-line-tattoo-artist/', 'Meet Sami'],
    ],
  },
  '/tattoo-voucher/': {
    eyebrow: 'Giving a Voucher',
    title: 'How Does a Tattoo Voucher Work?',
    intro:
      'A tattoo voucher lets someone else choose the design, the artist and the date. Ours come in $300, $500 and $1,000 amounts, last three years and can be used for tattoos or piercings at The Tattoo House. Request one online and we will email the payment details.',
    cards: [
      ['Do tattoo gift cards cover the whole tattoo?', 'It depends on the design. They come off the final price, and the person pays any difference. A $300 voucher suits a small piece or a deposit, while larger amounts help with a longer session.', '/tattoo-near-me/', 'Compare tattoo prices'],
      ['Can I buy a tattoo gift card near me online?', 'Yes. You do not need to visit. If you are looking for tattoo gift cards near me in Bundaberg, send the request through our booking form and we can supply it digitally or as a printed card.', '/book-tattoo-studio-near-me/', 'Request a voucher'],
      ['Is a tattoo shop gift card a good present?', 'A tattoo voucher is safer than choosing the design yourself. A gift card tattoo shop voucher gives the person time to plan. They must be 18 or over with photo ID to be tattooed in Queensland.', '/your-first-tattoo/', 'Share our first tattoo guide'],
      ['What should I check on gift cards for tattoo shops?', 'Check the expiry date, whether it covers piercings, and what happens if plans change. A gift card tattoo booking with us follows the same rescheduling rules as any other.', '/refund-policy/', 'Read the voucher terms'],
    ],
  },
  '/flash-tattoo/': {
    eyebrow: 'About Flash',
    title: 'What Is a Flash Tattoo?',
    intro:
      'A flash tattoo is a design the artist has already drawn, with a set size and price. You choose it, agree the placement and book. It takes less planning than a custom piece, which makes it a good option if you like the artwork as it is.',
    cards: [
      ['Is there a tattoo flash day near me?', 'Our flash pieces are booked by appointment in Bundaberg, not on a first-come basis. If you are searching for a flash day tattoo near me, choose a design on this page and send us your preferred dates.', '/book-tattoo-studio-near-me/', 'Claim a design'],
      ['Do you run a tattoo flash day in Sydney or Melbourne?', 'Not as a regular event. A Melbourne tattoo flash day or Sydney visit would be part of a mobile booking, so ask us if a group would like flash work done on one trip.', '/mobile-tattoo-artist/', 'See mobile bookings'],
      ['Which artists draw traditional flash?', 'Shannon Cooney works in bold, old school styles. If you are comparing American traditional tattoo artists near me, look for solid black outlines and a limited colour palette that will hold up over time.', '/services/american-traditional-tattoo-artists/', 'See traditional tattoos'],
    ],
  },
  '/faq-how-much-do-tattoos-cost/': {
    eyebrow: 'Price Questions',
    title: 'How Much Do Tattoos Cost in Bundaberg?',
    intro: `Our tattoos start from ${from('fine-line-tattoos')} for small fine line or lettering work, ${from('custom-tattoo-artist')} for custom designs and ${from('realism-tattoo')} for realism. How much a tattoo costs depends on size, detail, placement and time, so we quote each design after seeing your brief.`,
    cards: [
      ['How much does a small tattoo cost?', `Small, simple designs start from ${from('fine-line-tattoos')}. A tiny tattoo still needs setup, sterile supplies and design time, which is why the price does not drop to a few dollars for a small symbol.`, '/services/fine-line-tattoos/', 'See fine line prices'],
      ['How do artists price a tattoo?', 'A tattoo price comes from size, detail, colour, placement and how long you will be in the chair. When you compare tattoos and prices, check that each quote is for the same size and finish.', '/tattoo-near-me/', 'Compare tattoo prices'],
      ['What is the ear piercing price?', `Ear lobes start from ${from('ear-lobe-piercing')} with starter jewellery included. The earring piercing price can change with the placement and with titanium or gold upgrades.`, '/piercing-studio-near-me/', 'See the piercing menu'],
      ['How much is a tattoo by the hour?', 'Longer pieces are based on time: from $180 to $200 per hour, depending on the artist. For big projects, tattoos and cost are planned across several sessions, so you can spread the spending.', '/tattoo-artists-near-me/', 'Compare tattoo artists near me'],
      ['Is aftercare included?', 'Advice is. We explain cleaning and the best cream for tattoos on your skin type before you leave, but you buy your own products.', '/tattoo-aftercare/', 'Read the aftercare guide'],
      ['Can I lower the cost?', 'New clients can use the code newbie for 5% off eligible services, and paying with crypto takes 10% off. You can also ask for a simpler version of the design.', '/book-tattoo-studio-near-me/', 'Get a quote'],
    ],
  },
  '/tattoo-aftercare/': {
    eyebrow: 'Products & Care',
    title: 'What Is the Best Tattoo Aftercare?',
    intro:
      'Keep it simple: wash gently, pat dry, and use a very thin layer of plain moisturiser. Keep the tattoo out of the sun, pools and the ocean until the skin has closed. Follow what your artist told you first, because they have seen your skin.',
    cards: [
      ['Which soap should I use after a tattoo?', 'Choose a mild, unscented wash. An antibacterial soap for tattoo aftercare is fine if it does not dry or sting your skin, and a fragrance free soap for tattoo aftercare is usually the gentlest choice.', '/faq-how-much-do-tattoos-cost/', 'More common questions'],
      ['What is the best cream for tattoos?', 'Look for a tattoo aftercare cream with no fragrance and a short ingredient list. A cream good for tattoos should soak in, not sit on top. If the skin looks wet or shiny, use less.', '/preparing-for-a-tattoo/', 'Buy supplies beforehand'],
      ['Lotion or tattoo aftercare ointment?', 'Ointment is thicker and can suit the first few days. A light tattoo aftercare lotion is easier to spread once peeling starts. A plain moisturizer for tattoo aftercare works for most people from then on.', '/blog/tattoo-healing-process-days-1-to-42/', 'See each healing stage'],
      ['Is tattoo aftercare in Australia any different?', 'The steps are the same, but the sun is stronger. After care for a tattoo here means covering it with loose clothing until it heals, then using SPF 50+ sunscreen every time it is exposed.', '/contact-tattoo-shop-bundaberg/', 'Ask us about healing'],
    ],
  },
  '/your-first-tattoo/': {
    eyebrow: 'Ideas & Placement',
    title: 'What Is the Best First Tattoo to Get?',
    intro:
      'The best first tattoo is one you have wanted for a while, in a size that suits the detail, on a spot that heals easily. Small botanical pieces, simple symbols, short script and bold traditional designs all work well. Bring the idea and let your artist advise on the size.',
    cards: [
      ['Where is the best place for a first tattoo?', 'The outer forearm, upper arm and calf are the best first tattoo spots for most people. The skin is firm and easy to keep clean. Ribs, hands and feet are usually more sensitive.', '/preparing-for-a-tattoo/', 'Prepare for the day'],
      ['What are good first tattoo ideas?', 'The best first tattoo ideas are personal but simple: a favourite flower, a date, a pet outline or a small animal. If you need more tattoo ideas for a first tattoo, save pictures and note what they share.', '/tattoo-studios-near-me/', 'Browse our gallery'],
      ['Which first tattoo placements age well?', 'The best placements for a first tattoo stay out of constant sun and friction. The best spot for a first tattoo at work may also be one you can cover, such as the upper arm or thigh.', '/services/fine-line-tattoos/', 'See fine line designs'],
      ['How do I choose between tattoo artists near me?', 'The best first tattoos come from a clear brief and an artist who works in that style. Ask about hygiene, healed photos and touch-ups. The best place to put a first tattoo is something you can decide together.', '/tattoo-artists-near-me/', 'Meet the artists'],
    ],
  },
  '/preparing-for-a-tattoo/': {
    eyebrow: 'Before the Day',
    title: 'How Do I Start Preparing for a Tattoo?',
    intro:
      'Start preparing for a tattoo about a week ahead. Moisturise daily, avoid sunburn, sleep well and drink water. Skip alcohol for at least 24 hours, eat before you arrive, and bring current photo ID. Tell us early about any illness, medicine or allergy.',
    cards: [
      ['Can a tattoo pain scale chart tell me what to expect?', 'Only roughly. A tattoo pain scale chart usually marks ribs, feet and hands as harder, and the outer arm and calf as easier. The best places for a first tattoo are ones where you can relax and keep still.', '/your-first-tattoo/', 'Find the best place to have a first tattoo'],
      ['Should I use a tattoo numbing cream?', 'Ask your artist first. Some numbing products change how the skin feels to work on, and they do not suit everyone. Read the label, and check with a pharmacist if you take medicine or have a skin condition.', '/contact-tattoo-shop-bundaberg/', 'Ask before you buy'],
      ['What should I buy before I visit the tattoo studio near me?', 'Get a mild wash and a plain moisturiser. An antibacterial soap for tattoo aftercare is optional. A tattoo aftercare ointment can help in the first days, but the best tattoo aftercare is clean hands and a thin layer.', '/tattoo-aftercare/', 'See aftercare steps'],
      ['What tattoo cost should I confirm first?', 'Confirm the tattoo price, the deposit and how long the session will take. The best placement for a first tattoo can also change the quote, so agree the size and spot together.', '/tattoo-near-me/', 'See starting prices'],
    ],
  },
  '/artists/sami-grace-atkins-fine-line-tattoo-artist/': {
    eyebrow: "Sami's Specialties",
    title: 'What Should I Ask a Fine Line Tattoo Artist?',
    intro:
      'Ask a fine line tattoo artist how small the design can go, how the lines will age and whether you can see healed work. Sami plans spacing before size, so stems, script and small details still read clearly after the skin settles.',
    cards: [
      ['How do fine line tattoo artists make the lines last?', 'If you ask a tattoo artist for fine lines, they should talk about steady depth, enough space between strokes and sensible placement. Fingers and feet fade sooner, so Sami may suggest a forearm, shoulder or ankle.', '/services/fine-line-tattoos/', 'See fine line tattoos'],
      ['Does Sami do micro realism?', 'Yes. If you are looking for the best micro realism tattoo artists, check that shading stays soft at a small size. Sami also works in larger black and grey realism, alongside the other realistic tattoo artists here.', '/services/micro-realism-tattoo/', 'See micro realism'],
      ['Can I book Sami for a fine line tattoo in Brisbane?', 'Sami works from Bundaberg and takes mobile requests. For a fine line tattoo in Brisbane, travel is quoted separately. You can also come to see our Bundaberg tattoo artists in the studio.', '/mobile-tattoo-artist/', 'See mobile options'],
    ],
  },
  '/artists/mikaela-atkins-realism-tattoo-artist/': {
    eyebrow: "Mikaela's Specialties",
    title: 'How Do I Brief a Realism Tattoo Artist?',
    intro:
      'Give a realism tattoo artist sharp photos, a clear subject and enough space on the body. Mikaela works in colour realism, neotraditional and Japanese fusion, and will explain which details to keep, enlarge or leave out so the piece still reads from a distance.',
    cards: [
      ['Who does realism near me in colour?', 'Of our Bundaberg tattoo artists, Mikaela does. A colour tattoo with lifelike shading needs careful contrast, because soft tones fade first. Realistic tattoo artists plan darker values underneath so the image holds its shape.', '/services/colour-tattoo/', 'See colour tattoos'],
      ['Is Mikaela an animal realism tattoo artist?', 'Yes, animals and flora are a good fit for this style. Send several photos in natural light, showing the eyes and coat clearly, and tell us which expression feels most like your pet.', '/services/realism-tattoo/', 'See realism tattoos'],
      ['Can I book Japanese work with Mikaela?', 'Yes. Japanese tattoo artists plan the background as carefully as the subject. An irezumi tattoo artist will usually talk about the full arm or back before drawing a single dragon or koi.', '/services/japanese-tattoo-artist/', 'See Japanese tattoos'],
    ],
  },
  '/artists/shannon-cooney-piercers-near-me/': {
    eyebrow: "Shannon's Specialties",
    title: 'How Do I Compare Piercers Near Me?',
    intro:
      'Choose a piercer who checks your anatomy, uses sterile single-use needles and explains how the jewellery will be downsized. Shannon Cooney does this for every appointment in Bundaberg, and also tattoos American traditional, blackwork and cover-ups.',
    cards: [
      ['Are there piercers near me who do more than ears?', 'Yes. Shannon also does nose, navel, dermal and other body piercing. If you want body piercing near me from someone who will say no to a poor placement, that is the approach here.', '/piercing-studio-near-me/', 'See the piercing menu'],
      ['Is Shannon a cover up artist too?', 'Yes. A cover up artist needs to see the old tattoo in daylight. Good cover up tattoo artists near me will explain what can be hidden, what may need lightening and how much larger the new design must be.', '/services/cover-up-tattoo-artist/', 'See cover-ups'],
      ['Can one visit cover a piercing and a tattoo?', 'Often, yes. As both a piercing studio near me and a tattoo studio, we can plan them together. Among Bundaberg tattoo artists, Shannon is the one to request for a combined booking.', '/book-tattoo-studio-near-me/?artist=shannon-cooney', 'Book with Shannon'],
    ],
  },
  '/blog/best-place-to-get-first-tattoo-bundaberg/': {
    eyebrow: 'Choosing Well',
    title: 'What Is the Best Place to Get a First Tattoo?',
    intro:
      'The best place to get a first tattoo is a licensed studio that answers your questions, shows healed work and agrees the design before the day. For the body, the best place for a first tattoo is usually the outer arm or calf, where healing is easier.',
    cards: [
      ['What first tattoo designs work well?', 'Simple first tattoo designs with open space age best. The best first tattoo to get is one that still looks clear at arm’s length, so avoid tiny letters and crowded detail.', '/services/custom-tattoo-artist/', 'Work with a custom tattoo artist'],
      ['How accurate is a tattoo hurt scale?', 'A tattoo hurt scale is only a guide, because people feel it differently. The best first tattoo placement for comfort is firm, fleshy skin. The best places for a first tattoo are rarely the ribs or feet.', '/preparing-for-a-tattoo/', 'Keep preparing for a tattoo'],
      ['What tattoo cost should a beginner expect?', 'Expect the tattoo cost to reflect size and time. The best placements for a first tattoo are also easier to work on, which can keep the session shorter. Ask for a quote before paying a deposit.', '/services/fine-line-tattoos/', 'Compare fine line tattoos'],
      ['How do I pick a tattoo shop in Bundaberg?', 'Visit the website, read reviews and send one clear question. How Bundaberg tattoo artists reply tells you a lot. The best first tattoo starts with someone who listens.', '/tattoo-artists-near-me/', 'See tattoo artists near me'],
    ],
  },
  '/blog/mobile-tattoo-artist-services-australia-wide/': {
    eyebrow: 'Planning a Visit',
    title: 'Is a Mobile Tattoo Right for Me?',
    intro:
      'A mobile tattoo suits you if you live far from a studio, find travel hard or want a private setting with friends. It needs more planning than a studio visit and travel is an extra cost, so it makes the most sense for larger pieces or shared bookings.',
    cards: [
      ['Is mobile tattooing legal?', 'It can be, but the rules differ between states and councils. Is mobile tattooing legal where you live? Ask any mobile tattoo artist what licence and approvals apply to your address before you book.', '/mobile-tattoo-artist/', 'How a mobile tattoo artist works'],
      ['How do I find a mobile tattoo artist near me?', 'Check the artist’s portfolio first, then their hygiene setup. A mobile tattoo studio or mobile tattoo shop should bring single-use needles, fresh barriers and a safe way to dispose of sharps.', '/mobile-tattoo-artist-near-me/', 'Find a mobile tattoo artist near me'],
      ['Can I book in Brisbane, Sydney or Melbourne?', 'Yes, by request. For a mobile tattoo artist in Brisbane, a mobile tattoo artist in Sydney or a mobile tattoo artist in Melbourne, send your suburb and dates. We quote travel from Bundaberg.', '/services/realism-tattoo/', 'Plan a realism tattoo'],
      ['What about Adelaide, Perth or a wedding?', 'A mobile tattoo artist in Adelaide or a mobile tattoo artist in Perth needs more notice because of flights. For a mobile tattoo artist for a wedding, keep designs small and book months ahead.', '/services/fine-line-tattoos/', 'See small fine line tattoos'],
    ],
  },
  '/blog/tattoo-healing-process-days-1-to-42/': {
    eyebrow: 'Healing Questions',
    title: 'What Are the Stages of the Tattoo Healing Process?',
    intro:
      'The tattoo healing process usually moves from tenderness and fluid, to peeling and itching, to skin that looks healed but is still settling. The surface often closes in two to four weeks. Deeper layers take longer, so keep protecting the tattoo from sun after it looks finished.',
    cards: [
      ['How long can a tattoo take to heal?', 'Many settle on the surface within a month, but larger pieces and high-friction areas take longer. Get medical advice if redness spreads, pain gets worse, or you see pus or develop a fever.', '/tattoo-aftercare/', 'Read our tattoo aftercare steps'],
      ['What is the best cream after a tattoo?', 'The best cream for tattoos is plain and fragrance-free. A tattoo aftercare ointment or one of the thicker tattoo aftercare balms may suit the first days. The most recommended cream for tattoos is still the one your skin tolerates.', '/services/realism-tattoo/', 'See a healed realism tattoo'],
      ['Which soap is best while it heals?', 'Use a mild soap for tattoo aftercare and clean hands. An antibacterial soap for tattoo aftercare is not essential if a gentle wash suits you. The best tattoo aftercare avoids scrubbing.', '/services/fine-line-tattoos/', 'See fine line tattoos'],
      ['Is body piercing aftercare different?', 'Yes. Body piercing aftercare uses sterile saline, not cream. Leave the jewellery in, avoid twisting it, and come back to have the post shortened once the swelling has gone.', '/services/helix-cartilage-piercings/', 'See helix cartilage piercings'],
    ],
  },
  '/blog/fine-line-realism-tattoo-or-black-and-grey/': {
    eyebrow: 'Choosing a Style',
    title: 'Can I Get a Fine Line Realism Tattoo?',
    intro:
      'Yes. A fine line realism tattoo uses thin outlines with soft shading, so it feels lighter than full realism. It suits flowers, animals and small portraits. It needs enough size for the shading to stay clear, and it is worth choosing an artist who works in both styles.',
    cards: [
      ['Who does fine line tattoos and shading together?', 'Look for a fine line tattoo artist with healed shaded work. Those who also do realism can tell you where a thin outline is enough and where it needs contrast.', '/services/fine-line-tattoos/', 'See fine line tattoos'],
      ['When is a realism tattoo the better choice?', 'Choose a realism tattoo when likeness matters, such as a pet or a face. A realism tattoo artist needs space, so these pieces usually start larger than fine line pieces.', '/services/realism-tattoo/', 'See a realism tattoo'],
      ['Are black and grey realism tattoos easier to maintain?', 'Often. They rely on strong contrast, which stays readable as skin ages. Artists build depth with dark areas, not extra detail.', '/services/black-and-grey-realism-tattoos/', 'See black and grey realism tattoos'],
      ['Should I ask a minimalist tattoo artist instead?', 'If you want clean symbols without shading, yes. A minimalist tattoo artist works with few strokes. For a tattoo artist doing fine lines at a tiny size, spacing matters more than detail.', '/services/micro-realism-tattoo/', 'Compare a micro realism tattoo'],
    ],
  },
};

export const PAGE_GUIDES = {
  ...MAIN_GUIDES,
  ...Object.fromEntries(
    ALL_DETAILED_SERVICES.filter((s) => SERVICE_GUIDES[s.slug]).map((s) => [`/services/${s.slug}/`, SERVICE_GUIDES[s.slug]])
  ),
};
