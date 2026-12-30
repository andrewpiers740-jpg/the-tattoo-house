// FAQ copy for every page. Facts come from src/config/site.js and the refund policy;
// prices are read from the service data so they cannot fall out of step.

// Change this when page content is really edited. It feeds the visible "Last updated"
// line, dateModified and the sitemap.
export const CONTENT_UPDATED = '2026-12-30';

const DEPOSIT = {
  q: 'How does the $300 deposit work?',
  a: "A $300 AUD deposit confirms your appointment and comes off the final price of your session. It is non-refundable for change of mind, but you can move it to a new date once if you give us at least 48 hours' notice. If we have to cancel, you can rebook or ask for a full refund.",
  href: '/refund-policy/',
  link: 'Read the refund policy',
};

const AGE = {
  q: 'How old do you have to be to get a tattoo or piercing?',
  a: "You must be 18 or older to be tattooed in Queensland, even with a parent's permission. Bring current government photo ID. For eligible piercings on a minor, a parent or legal guardian must attend in person, show matching ID and give written consent.",
};

const PAY = {
  q: 'How can I pay, and are there any discounts?',
  a: 'You can pay by bank transfer (OSKO), PayID or crypto. Paying with crypto takes 10% off, and new clients can use the code newbie for 5% off eligible services. We review each request within 24 to 48 hours, then email the payment details for your deposit.',
};

const MOBILE = {
  q: 'Can your artists travel to me?',
  a: 'Yes. Our artists offer mobile tattoo and piercing appointments across Australia, at a home, hotel or private suite. Travel is quoted separately for your location and can include flights, local transport and accommodation. Once travel is booked, those costs cannot be refunded if you cancel.',
  href: '/mobile-tattoo-artist/',
  link: 'See studio and mobile options',
};

export const PAGE_FAQS = {
  '/': {
    title: 'Tattoo Shops Near Me: Your Questions Answered',
    items: [
      {
        q: 'Are there tattoo shops near me in Bundaberg?',
        a: 'Yes. The Tattoo House is an appointment-only tattoo and piercing studio at 75 Bourbong St, Bundaberg QLD 4670. Sessions run on Monday, Tuesday, Thursday and Friday from 9:30 AM to 2:30 PM. Tattoos and piercings are both done at the same address.',
        href: '/contact-tattoo-shop-bundaberg/',
        link: 'Find the studio',
      },
      {
        q: 'How do I choose between top rated tattoo shops near me?',
        a: 'Compare finished work in your style, hygiene, clear prices and recent reviews. Whether you search for a tattoo parlour near me or a studio tattoo near me, ask to see healed photos and read the deposit terms before you pay. The tattoo shops near me worth booking answer those questions clearly.',
      },
      {
        q: 'Do tattoo shops near me take walk-ins?',
        a: 'Some do, but The Tattoo House does not. Every tattoo and piercing is booked ahead, so your artist has time to prepare. Send your idea, size, placement and photos through the booking page. We review briefs within 24 to 48 hours, then confirm your appointment.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Request an appointment',
      },
      DEPOSIT,
      AGE,
      MOBILE,
      {
        q: 'Which tattoo artist should I choose?',
        a: 'Choose by style. Sami Grace Atkins works in fine line, black and grey realism and illustrative tattoos. Mikaela Atkins focuses on colour realism, neotraditional and Japanese fusion. Shannon Cooney covers American traditional, blackwork, cover-ups and body piercing. If you are unsure, send your idea and we will suggest someone.',
        href: '/tattoo-artists-near-me/',
        link: 'Meet the artists',
      },
    ],
  },
  '/tattoo-near-me/': {
    title: 'Tattoo Services: Common Questions',
    items: [
      {
        q: 'How much does a tattoo cost in Bundaberg?',
        a: 'Our tattoo services start from $150 AUD for fine line and lettering, $600 for work that needs a half day, such as black and grey realism, and $1,200 for a full day. The final quote depends on size, detail and placement, and we confirm it after reviewing your brief.',
      },
      {
        q: 'Where can I get a tattoo near me in Bundaberg?',
        a: 'You can get a tattoo near me at The Tattoo House, 75 Bourbong St, Bundaberg. We work by appointment only, so send your idea, size and placement first. An artist reviews it within 24 to 48 hours and replies with advice, a price and available dates.',
      },
      {
        q: 'Which tattoo style suits my idea?',
        a: 'Start with how much detail you want and how large the tattoo can be. Fine line suits small, simple designs. Realism and portraits need more space to hold their shading. Traditional tattoos use bold outlines and solid colour. Send us photos of work you like and we will recommend a style and size.',
        href: '/blog/fine-line-realism-tattoo-or-black-and-grey/',
        link: 'Compare fine line and realism',
      },
      {
        q: 'Do tattoos hurt?',
        a: 'Yes, but the level depends on placement, session length and you. Areas with more padding, such as the outer arm, are usually easier than ribs, feet or hands. Sleep well, eat a proper meal and drink water beforehand. You can ask your artist for a break at any time.',
        href: '/your-first-tattoo/',
        link: 'Read the first tattoo guide',
      },
      DEPOSIT,
      AGE,
    ],
  },
  '/piercing-studio-near-me/': {
    title: 'Piercing Services: Common Questions',
    items: [
      {
        q: 'How much does a piercing studio near me charge?',
        a: 'Most of our ear, nose and body piercings are $45 AUD. Nipple piercings are $55, industrials are $65 and dermals are $80. Each price includes a consultation, an anatomy check and surgical steel jewellery. Titanium and 14k gold upgrades cost extra.',
      },
      {
        q: 'How long does a piercing take to heal?',
        a: 'It depends on the piercing. Ear lobes and septums usually take six to eight weeks. Nostrils take three to four months. Cartilage piercings, such as helix and conch, take six to nine months, and a daith can take up to a year. Keep cleaning it with sterile saline until it has fully healed.',
        href: '/tattoo-aftercare/',
        link: 'Read the aftercare guide',
      },
      {
        q: 'Do you use a piercing gun?',
        a: 'No. Any piercing studio near me should use needles, and we do. We pierce with sterile, single-use hollow needles, because piercing guns use blunt force and cannot be properly sterilised. Your piercer marks the placement, checks that you are happy with it, and fits a longer starter post so there is room for swelling.',
      },
      {
        q: 'Can someone under 18 get a piercing?',
        a: 'Some piercings, such as standard ear lobes, may be available to minors. A parent or legal guardian must be in the studio, show photo ID that matches and give written consent. Tell us the age of the client when you book, so we can confirm whether the piercing is allowed.',
      },
      DEPOSIT,
    ],
  },
  '/body-piercing-and-tattoo-near-me/': {
    title: 'Choosing a Tattoo or Piercing Service',
    items: [
      {
        q: 'What tattoo and piercing services do you offer?',
        a: 'We offer 14 tattoo styles, including fine line, black and grey, realism, Japanese, traditional, lettering, colour and cover-ups. Our piercing services cover ear lobes, cartilage, conch, daith, septum, nostril, navel and dermals, plus jewellery fitting and downsizing. All of them are by appointment.',
      },
      {
        q: 'Can I book body piercing and a tattoo near me on the same day?',
        a: 'Often, yes, if there is time and both placements can heal comfortably. Mention both in your booking request so we can check the artist, the order and the session length. Shannon Cooney does both tattooing and piercing. We may suggest two visits for a long tattoo session.',
      },
      {
        q: 'How do I book a service?',
        a: 'Choose a service and send a booking request with your idea, placement, rough size and preferred dates. An artist reviews it within 24 to 48 hours and replies about design, timing and price. Your date is confirmed once the $300 AUD deposit has been paid.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Start a booking request',
      },
      MOBILE,
      DEPOSIT,
      AGE,
      PAY,
    ],
  },
  '/tattoo-artists-near-me/': {
    title: 'Choosing a Tattoo Artist in Bundaberg',
    items: [
      {
        q: 'How do I choose between tattoo artists near me?',
        a: 'Match the artist to the style you want. Look through their finished work and check that they regularly do the kind of tattoo you have in mind. Sami works in fine line and realism, Mikaela in colour and Japanese fusion, and Shannon in traditional, blackwork, cover-ups and piercing.',
      },
      {
        q: 'Who does the body piercing?',
        a: 'Shannon Cooney is our resident body piercer as well as a tattoo artist. Shannon can help with placement, starter jewellery and downsizing appointments. Choose Shannon in the booking form, or tell us which piercing you want and we will match you with a time.',
        href: '/artists/shannon-cooney-piercers-near-me/',
        link: "View Shannon's profile",
      },
      {
        q: 'Can I ask for a particular artist?',
        a: 'Yes. Pick your preferred artist in the booking form and they will review your brief within 24 to 48 hours. If another artist suits the style better, or can see you sooner, we will tell you before you pay a deposit, so the choice stays with you.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Book with your artist',
      },
      {
        q: 'Do your artists travel?',
        a: 'Yes. Our resident artists are based in Bundaberg and also take mobile appointments around Australia. Tell us your suburb, your idea and a few possible dates. We will quote the tattoo and the travel separately, so you can see what each part costs before you commit.',
        href: '/mobile-tattoo-artist/',
        link: 'See mobile options',
      },
      DEPOSIT,
      AGE,
      PAY,
    ],
  },
  '/tattoo-studios-near-me/': {
    title: 'About Our Tattoo Portfolio',
    items: [
      {
        q: 'How do I compare tattoo studios near me by their portfolio?',
        a: 'Look for finished work in the style you want, with clean lines, smooth shading and more than one example. Ask to see healed photos too. Then check that the studio explains its hygiene, pricing and deposit clearly before you pay anything.',
      },
      {
        q: 'Can I get the same tattoo I see in the portfolio?',
        a: 'We will not copy a custom tattoo that was drawn for someone else, but it makes a good starting point. Tell us which piece you like and what stands out, such as the shading, subject or placement. Your artist will draw an original design around your own idea.',
        href: '/services/custom-tattoo-artist/',
        link: 'See custom design tattoos',
      },
      {
        q: 'What tattoo styles are in the portfolio?',
        a: 'The portfolio includes realism, black and grey, Japanese, fine line, traditional, lettering, illustrative and colour tattoos. Use the filters to narrow it down. Select any photo to open the page for that style, where you can see more examples, the starting price and how long a session usually takes.',
      },
      {
        q: 'How do I send reference photos?',
        a: 'Attach them to your booking request, along with the placement and a rough size. Two or three clear photos are usually enough. Tell us what you like in each one, because that helps more than a long list of images. An artist will review everything within 24 to 48 hours.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Send your idea',
      },
      {
        q: 'Will my tattoo look different once it heals?',
        a: 'Yes, a little. Fresh tattoos look darker and shinier, then peel and soften over the first few weeks. Deeper healing continues for about six weeks. Good aftercare and daily sunscreen after healing help keep the contrast. If a small area heals lightly, ask us about a touch-up.',
        href: '/tattoo-aftercare/',
        link: 'Read the aftercare guide',
      },
      DEPOSIT,
      AGE,
    ],
  },
  '/book-tattoo-studio-near-me/': {
    title: 'Booking a Tattoo or Piercing',
    items: [
      {
        q: 'How do I book a tattoo studio near me?',
        a: 'Fill in the booking form with your service, placement, size, preferred artist and date. An artist reviews it within 24 to 48 hours and replies about the design, timing and price. Sending the form is a request only. Your appointment is confirmed once the deposit has been paid.',
      },
      DEPOSIT,
      PAY,
      {
        q: 'What photos should I send with my request?',
        a: 'Send two or three clear pictures of the style or subject you like, plus one photo of the body area in natural light. If you want an old tattoo covered or reworked, include a straight, close photo of it. Tell us what you like in each picture.',
      },
      {
        q: 'Can I book with a friend?',
        a: 'Yes. Send one request each and mention the other person in both, so we can look for times that work together. Everyone needs their own design, placement and current photo ID. We will confirm whether the sessions can run on the same day before you pay a deposit.',
      },
      {
        q: 'What if I need to change my appointment?',
        a: "Tell us at least 48 hours before your start time and we can move your deposit to a new date once. With less notice, or if you miss the appointment, the deposit is forfeited. Arriving more than 30 minutes late without telling us can also mean losing it.",
      },
      AGE,
      MOBILE,
    ],
  },
  '/mobile-tattoo-artist/': {
    title: 'Studio & Mobile Tattoo Questions',
    items: [
      {
        q: 'How do I book a mobile tattoo artist?',
        a: 'You send your idea, location and possible dates. We quote the tattoo or piercing and the travel separately. Once you approve the quote and pay the $300 AUD deposit, we confirm the date. Your artist then brings a portable sterile setup, single-use needles and fresh barriers to the agreed space.',
        href: '/blog/mobile-tattoo-artist-services-australia-wide/',
        link: 'Read how mobile sessions work',
      },
      {
        q: 'Where can a mobile artist work?',
        a: 'A home, hotel or private suite can work if it is clean, well lit and has enough room. Your artist also needs a power point, hand-washing facilities and a surface that can be wiped down. Keep pets and visitors out during the session. We check the space with you before confirming.',
      },
      {
        q: 'How much does mobile tattoo travel cost?',
        a: 'There is no flat travel fee, because the cost depends on where you are. A quote may include flights, local transport, equipment baggage and accommodation. You see it before you commit. Once travel has been booked, those costs are non-refundable if you cancel or postpone.',
      },
      {
        q: 'What happens after the artist leaves?',
        a: 'You get the same aftercare advice as studio clients, including when to remove the bandage and how to wash the area. Have a mild soap and a plain moisturiser ready at home. If something does not look right while you heal, send us a clear photo and we will help.',
      },
      {
        q: 'How long does a home visit take?',
        a: 'Allow extra time on top of the tattoo itself. Your artist needs to check the room, set up barriers, place the stencil and pack down safely afterwards. A small piece can still take a couple of hours from arrival to finish. We give you a time estimate with the quote.',
      },
      {
        q: 'Can you pierce at a mobile appointment too?',
        a: 'Yes, many piercings can be done on a mobile visit if the space is suitable. Tell us which placement you want, so we can bring the right jewellery and check that it is safe to do away from the studio. Parent or guardian and ID rules still apply to minors.',
      },
      {
        q: 'Should I come to the studio or book a mobile visit?',
        a: 'Choose the studio if you can get to Bundaberg, as there is no travel to pay for. We are at 75 Bourbong St and work by appointment only. A mobile visit makes more sense if you live far away, need privacy, or have several people who want to be tattooed together.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Request either option',
      },
      AGE,
      DEPOSIT,
      PAY,
    ],
  },
  '/tattoo-aftercare/': {
    title: 'Tattoo & Piercing Aftercare Questions',
    items: [
      {
        q: 'What does good tattoo aftercare involve?',
        a: "Leave the bandage on for the 24 to 48 hours your artist recommends. Then wash the tattoo gently with lukewarm water and a mild antibacterial soap, pat it dry with clean paper towel, and apply a very thin layer of aftercare balm. Do not pick, scratch or soak it.",
      },
      {
        q: 'Can I go to work after getting a tattoo?',
        a: 'Usually, yes. Plan for some tenderness, and keep the area clean and covered if your job is dusty or physical. Loose clothing helps. A design on a hand, foot or joint may need a few easier days, so ask your artist before you book around work.',
      },
      {
        q: 'How long does a tattoo take to heal?',
        a: 'Most tattoos peel during the first two weeks, and the surface settles by about week three. Deeper healing continues until around week six. Large or heavily shaded pieces can take longer. Keep the tattoo out of the sun until it has healed, then use a high SPF sunscreen.',
        href: '/blog/tattoo-healing-process-days-1-to-42/',
        link: 'See the day-by-day timeline',
      },
      {
        q: 'How do I clean a new piercing?',
        a: 'Wash your hands, then use a sterile saline spray on the piercing twice a day. Let it air dry or pat it with clean paper towel. Do not twist the jewellery or use alcohol or hydrogen peroxide. Come back at four to six weeks so we can check whether the post should be shorter.',
        href: '/services/piercing-jewellery/',
        link: 'See jewellery downsizing',
      },
      {
        q: 'When can I swim or exercise after a tattoo?',
        a: 'Avoid pools, the ocean, baths and spas until the skin has fully closed, which is usually at least two to three weeks. Wait a few days before heavy exercise, and longer if the movement stretches or rubs the tattoo. Rinse off sweat gently and wear loose, clean clothing.',
      },
      {
        q: 'How do I know if a tattoo or piercing is infected?',
        a: 'Mild redness, swelling and tenderness are normal in the first few days. See a doctor promptly if you notice spreading redness, increasing pain, pus, heat or a fever. Leave piercing jewellery in until you have medical advice. We can help with aftercare, but we cannot diagnose an infection.',
      },
    ],
  },
  '/refund-policy/': {
    title: 'Refund & Cancellation Questions',
    items: [
      {
        q: 'Is the $300 tattoo deposit refundable?',
        a: 'No, not for change of mind. The $300 AUD deposit comes off your final price, and you can move it to a new date once with at least 48 hours\' notice. If The Tattoo House cancels, you can choose priority rebooking or a full refund. Your Australian Consumer Law rights still apply.',
      },
      {
        q: 'What happens if I cancel with less than 48 hours notice?',
        a: 'The deposit is forfeited, because we usually cannot fill the time that was held for you. The same applies if you miss the appointment, or arrive without valid photo ID for a tattoo. If something serious has happened, contact us as early as you can so we can talk about it.',
        href: '/contact-tattoo-shop-bundaberg/',
        link: 'Contact the studio',
      },
      {
        q: 'Can I get a refund on a gift voucher?',
        a: 'Vouchers cannot be exchanged for cash, except where the law requires it. They are valid for at least three years from the date of issue and can be passed to another eligible person before they are used. Anyone using a voucher for a tattoo must be 18 or older.',
        href: '/tattoo-voucher/',
        link: 'See gift vouchers',
      },
    ],
  },
  '/flash-tattoo/': {
    title: 'Flash Tattoo Questions',
    items: [
      {
        q: 'What is a flash tattoo?',
        a: 'A flash tattoo is a design that has already been drawn and is ready to be tattooed. Choosing one is quicker than starting a custom piece, because the drawing, size and price are already set. The photos on this page show similar finished tattoos, so ask to see the design itself before you claim it.',
      },
      {
        q: 'How much does a flash tattoo cost?',
        a: 'The flash designs shown here range from $200 to $360 AUD, depending on size and detail. The price is for the size listed. If you want it larger, in a different colour or altered, we will give you a new quote before the appointment is confirmed.',
      },
      {
        q: 'Are flash days walk-in?',
        a: 'No. Flash tattoos are by appointment, like everything else at The Tattoo House. Choose a design, send a request with your preferred date, and we will confirm that it is still available. The $300 AUD deposit policy applies, so ask us how it works for a design that costs less than that.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Request a flash design',
      },
      {
        q: 'Can I see a flash tattoo before I pay a deposit?',
        a: 'Yes. Ask us to send the drawing for the design you like, because the photos on this page show finished work in a similar style. Check the size, placement and colours, and ask any questions first. We only email payment details once you are happy with the design and the date.',
      },
      {
        q: 'Can I change a flash design?',
        a: 'Small changes, such as size, placement or colour, are often possible. Bigger changes turn it into a custom tattoo, which needs drawing time and a separate quote. Tell us what you would like to change when you send your request, and your artist will let you know what works.',
        href: '/services/custom-tattoo-artist/',
        link: 'See custom tattoos',
      },
      AGE,
      PAY,
    ],
  },
  '/mobile-tattoo-artist-near-me/': {
    title: 'Mobile Tour Questions',
    items: [
      {
        q: 'How do I book a tattoo on tour?',
        a: 'Choose a stop and send a booking request with your idea, placement and preferred day. We reply within 24 to 48 hours to confirm the artist, the time and the price. Dates and venues can change, so please wait for our confirmation before you book your own travel.',
      },
      {
        q: 'What if there is no mobile tattoo artist near me on this tour?',
        a: 'You can still ask for a private mobile appointment anywhere in Australia. Send your suburb, your idea and a few possible dates. We will quote the tattoo or piercing and the travel separately. Several people booking together can make a longer trip more practical.',
        href: '/mobile-tattoo-artist/',
        link: 'See mobile appointments',
      },
      DEPOSIT,
      {
        q: 'What will I pay for a tattoo on tour?',
        a: 'The tattoo is priced the same way as in the studio, by size, detail and time. Travel is quoted on its own, so you can see both figures before you decide. Sharing a visit with friends can spread the travel cost, because one trip covers several appointments.',
      },
      {
        q: 'What do you need at the venue?',
        a: 'We need a clean, well-lit room with space for a portable bed, a power point, hand-washing facilities and a surface that can be wiped down. Keep pets and visitors away while your artist works. We bring single-use needles, sterile supplies and fresh barriers for every client.',
      },
      {
        q: 'How early should I ask about a visit?',
        a: 'As early as you can, because flights, accommodation and the artist\'s calendar all have to line up. Send two or three possible dates and your suburb with the first message. If you need to be healed for a wedding or holiday, tell us that date as well so we can allow enough time.',
      },
      PAY,
      {
        q: 'Do the same age rules apply in other states?',
        a: 'You must be 18 or older with current government photo ID to be tattooed by us, wherever the session is held. Piercing rules for minors differ between states. Tell us the age and location of the client when you enquire, so we can confirm what is allowed before booking.',
      },
    ],
  },
  '/tattoo-voucher/': {
    title: 'Tattoo Gift Voucher Questions',
    items: [
      {
        q: 'How do tattoo gift vouchers work?',
        a: 'Choose a $300, $500 or $1,000 AUD voucher and send the request form. We email payment details, then send a voucher code once the payment is verified. It can be used for a tattoo, a piercing or a booking deposit, at our Bundaberg studio or on a mobile visit.',
      },
      {
        q: 'How long is a gift voucher valid?',
        a: 'Every voucher is valid for at least three years from the date of issue. It can be used with any of our artists and passed on to someone else before it is redeemed. Vouchers cannot be swapped for cash, except where Australian Consumer Law requires it.',
      },
      PAY,
      {
        q: 'Can I buy a tattoo voucher for someone under 18?',
        a: 'Not for a tattoo they want now, because Queensland law requires everyone to be 18 or older. A voucher is valid for at least three years, so it can be kept until their birthday. It may also be used for an eligible piercing if a parent or guardian attends and gives consent.',
      },
    ],
  },
  '/about-the-tattoo-house/': {
    title: 'About The Tattoo House',
    items: [
      {
        q: 'What is The Tattoo House?',
        a: 'The Tattoo House is an appointment-only tattoo and piercing studio at 75 Bourbong St, Bundaberg, Queensland. It opened in 2022 and has three resident artists: Sami Grace Atkins, Mikaela Atkins and Shannon Cooney. The team also takes mobile bookings across Australia.',
      },
      {
        q: 'Why is the studio appointment only?',
        a: 'Booking ahead gives your artist time to review your idea, prepare the design and set up a clean workspace. It also keeps the studio quiet and private, with no queue of walk-ins. You know your date, artist and quoted price before you arrive.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Request a time',
      },
      {
        q: 'How do you keep the studio clean?',
        a: 'We use single-use needle cartridges, fresh barriers for each client and Class-B autoclave sterilisation. Your artist opens sterile items in front of you, so please ask if you want to see how anything is done. The same approach applies to mobile appointments.',
      },
      {
        q: 'What do clients say about The Tattoo House?',
        a: 'The Tattoo House has a 4.9 out of 5 rating on Trustpilot from more than 425 reviews. You can read them on our home page. Look for ones that mention the style or piercing you want, as they may help you decide who to book with.',
        href: '/',
        link: 'Read the reviews',
      },
    ],
  },
  '/contact-tattoo-shop-bundaberg/': {
    title: 'Contacting the Studio',
    items: [
      {
        q: 'How do I contact The Tattoo House?',
        a: 'Call 0489 980 653, message us on WhatsApp, email booking@thetattoohouse.com.au or use the form on this page. We reply within 24 to 48 hours. If you already know what you want, the booking form is quicker, because it collects the details your artist needs.',
        href: '/book-tattoo-studio-near-me/',
        link: 'Go to the booking form',
      },
      {
        q: 'Where is your tattoo shop in Bundaberg and when is it open?',
        a: 'The studio is at 75 Bourbong St, Bundaberg QLD 4670. Sessions run on Monday, Tuesday, Thursday and Friday, from 9:30 AM to 2:30 PM, by appointment only. Please do not drop in without a booking, as your artist may be in the middle of a session.',
      },
      {
        q: 'What should I include in a tattoo enquiry?',
        a: 'Tell us the idea, the placement, a rough size in centimetres and whether you want colour. Add two or three reference photos and some dates that suit you. For a cover-up, send a clear photo of the existing tattoo in natural light. This helps us give you a useful answer the first time.',
      },
      DEPOSIT,
    ],
  },
  '/tattoo-ideas-and-meanings/': {
    title: 'Tattoo & Piercing Guides: Common Questions',
    items: [
      {
        q: 'What should I read before my first tattoo?',
        a: 'Start with our first tattoo guide, which covers styles, placement, pain, ID and the booking steps. Then read the preparation guide a few days before your appointment. After the session, the aftercare timeline explains what normal healing looks like from day one to week six.',
        href: '/your-first-tattoo/',
        link: 'Open the first tattoo guide',
      },
      {
        q: 'Who writes these tattoo ideas and meanings guides?',
        a: 'The guides are published by The Tattoo House, an appointment-only studio in Bundaberg, Queensland. They reflect how our own studio works, including deposits, ID rules and aftercare. They are general information. Your artist will give you advice that fits your tattoo, and a doctor should handle any medical concern.',
      },
      {
        q: 'Do tattoo ideas and meanings have to match?',
        a: 'No. A tattoo can carry a personal meaning, a traditional one, or none at all. Use our tattoo ideas and meanings as a starting point, then tell your artist what the design means to you. They can adjust the subject, flowers or colours to suit.',
      },
      {
        q: 'Can I ask a question the blog does not cover?',
        a: 'Yes. Send it through our contact page or on WhatsApp and we will reply within 24 to 48 hours. Questions about a specific tattoo are easier to answer with a photo, the placement and a rough size. You can also check the main FAQ page for booking and payment answers.',
        href: '/contact-tattoo-shop-bundaberg/',
        link: 'Ask the studio',
      },
    ],
  },
  '/privacy/': {
    title: 'Privacy Questions',
    items: [
      {
        q: 'What happens to the photo ID I upload?',
        a: 'We use it only to check that you are old enough for the service. The file is sent to the studio with your booking request and is not stored in the website database. Uploading ID is optional, but you must still bring the original to your appointment.',
      },
      {
        q: 'How can I see or remove my personal information?',
        a: 'Email booking@thetattoohouse.com.au and tell us what you would like to see, correct or delete. We may need to confirm who you are first. Some records may have to be kept where the law requires it, and we will explain if that applies to you.',
        href: '/contact-tattoo-shop-bundaberg/',
        link: 'Contact us about privacy',
      },
    ],
  },
  '/terms/': {
    title: 'Booking Terms: Common Questions',
    items: [DEPOSIT, AGE],
  },
};

// Two questions specific to each service. The cost and booking answers are added below.
const SERVICE_FAQS = {
  'black-and-grey-realism-tattoos': [
    ['Do black and grey tattoos age well?', 'Yes, black and grey tattoos usually age well, because they rely on contrast instead of bright colour. Black ink tends to hold up better in the sun than most colours. Leave enough open skin between the dark areas, protect the tattoo with sunscreen once healed, and it should stay readable for years.'],
    ['How big should black and grey realism tattoos be?', 'It depends on the detail. A simple symbol can be small, but faces, statues and layered shading need room, so many of these pieces cover a forearm, calf or upper arm. Your artist will suggest a size where the soft greys stay distinct after healing.'],
  ],
  'realism-tattoo': [
    ['What photo do I need for a realism tattoo?', 'Send the sharpest, highest-resolution photo you have, with clear light coming from one side. Good shadows give the tattoo depth. Avoid filters, heavy flash and screenshots. If you have several photos, send them all and tell us which expression, angle or detail matters most.'],
    ['Can realistic work be small?', 'Only up to a point. Realism depends on gradual shading, and fine detail can blur together if the tattoo is too small. For a compact design, microrealism may suit you better. Your artist can compare both options once they see your photo and placement.'],
  ],
  'japanese-tattoo-artist': [
    ['How long does a Japanese tattoo artist need for a sleeve?', 'A Japanese sleeve takes several full-day sessions, usually spread over months so the skin can heal in between. The number depends on coverage, background and colour. We plan the whole composition first, then work through it in stages, starting with the linework.'],
    ['What do Japanese tattoo designs mean?', 'Common subjects each have their own associations. Koi often represent perseverance, dragons are linked with strength and wisdom, and cherry blossoms suggest how brief life is. Wind, waves and clouds tie the design together. Tell your Japanese tattoo artist what matters to you, and they can suggest subjects that belong together.'],
  ],
  'fine-line-tattoos': [
    ['Do fine line tattoos fade faster?', 'They can soften sooner than bold tattoos, because there is less ink in the skin. Placement makes a big difference. Fingers, hands and feet wear quickly, while the forearm, upper arm and back hold better. Sunscreen after healing helps, and a touch-up can sharpen lines later on.'],
    ['How small can a fine line tattoo be?', 'Small enough to be delicate, but not so small that the lines close up as they heal. Lettering and detailed flowers need a little space between strokes. Your artist will show you the stencil at the recommended size, so you can judge it on your skin before starting.'],
  ],
  'american-traditional-tattoo-artists': [
    ['Why do American traditional tattoos last so well?', 'They use thick black outlines, solid shading and a small range of strong colours. That gives the design a clear structure, so it stays readable even as the ink softens with age. Simple shapes with open skin around them also help the tattoo stay clear from a distance.'],
    ['What designs do American traditional tattoo artists do most?', 'Classic choices include roses, daggers, swallows, snakes, panthers, skulls, hearts and ships. They work as single tattoos or can be collected into a sleeve over time. You can choose a classic subject and still have your artist draw an original version for you.'],
  ],
  'oriental-tattoo': [
    ['What is the difference between oriental and Japanese tattoos?', 'Japanese tattooing, or Irezumi, follows its own rules for backgrounds, subjects and layout. The style on this page is broader and draws on Chinese, Tibetan, Korean and Zen brushwork as well. If you want a classic Japanese sleeve, start with our Japanese tattoo page.'],
    ['Where does an Asian fusion tattoo work best?', 'Flowing subjects such as dragons, tigers and brushstrokes suit longer areas of the body. The arm, leg, back and ribs give the design room to move with the muscle. A smaller single motif can sit on the forearm or calf. Your artist will map the shape on your body first.'],
  ],
  'script-tattoo': [
    ['How do I choose a font for a script tattoo?', 'Think about the mood first. Script feels personal, blackletter is bold, and simple capitals are the easiest to read. Then check how it looks at the real size. Bring examples you like, or a sample of handwriting, and your artist will redraw the letters to fit your body.'],
    ['How small can a script tattoo be?', 'Letters need enough space inside and between them, because ink spreads slightly over time. Closed letters such as a, e and o fill in first when they are too small. If your quote is long, a larger area or fewer words will age better than shrinking the text.'],
  ],
  'anime-tattoo-studios-near-me': [
    ['Can anime tattoo studios near me do my favourite character?', 'Yes, we can. Send clear images of the character, the scene or panel you like, and the series name. We can keep it close to the original style or build a custom composition around it. Let us know whether you want full colour, black and white manga shading, or a mix.'],
    ['Is an anime tattoo better in colour or black and grey?', 'Colour suits bright, animated scenes, while black and grey works well for manga panels and high-contrast artwork. Colour usually takes longer. Your skin tone, placement and budget all matter too, so ask your artist to show you examples of both before you decide.'],
  ],
  'illustrative-tattoo': [
    ['What is an illustrative tattoo?', 'An illustrative tattoo looks like a drawing, etching or book illustration instead of a photograph. It uses visible linework, hatching and stippling to build shape and shadow. Botanicals, animals and storybook scenes all suit the style. It sits between bold traditional work and full realism.'],
    ['Can you turn my own drawing into a tattoo?', 'Often, yes. Send a clear scan or photo of the drawing. Your artist may thicken some lines, simplify small details or adjust the shape so that it heals well and follows your body. You will see the final stencil before any tattooing starts.'],
  ],
  'portrait-tattoos': [
    ['What photo works best for portrait tattoos?', 'Choose a sharp, high-resolution photo where the face is large and lit from one side. The eyes should be clear and in focus. Avoid group shots, filters and strong flash. For an older photo, send the best scan you can, and your artist will tell you if it has enough detail.'],
    ['Can you do a memorial or pet portrait?', 'Yes, we can work from photos of a person or a pet. Tell us what you would like to remember, such as an expression or marking, and whether you want a name or date included. Portrait tattoos are booked as full-day sessions, so there is time to build the likeness carefully.'],
  ],
  'micro-realism-tattoo': [
    ['Does a micro realism tattoo last?', 'It can last well with the right size, placement and care, but tiny details will soften over time. Choose a stable area that gets little friction or sun, such as the inner forearm or upper arm. Avoid fingers and feet. Your artist may simplify the image so it stays clear.'],
    ['What is the difference between microrealism and fine line?', 'Microrealism uses shading to make a small image look three-dimensional, like a miniature photo or painting. Fine line depends mostly on thin, simple strokes. A tiny flower outline is fine line, while the same flower with realistic light and shadow is microrealism.'],
  ],
  'colour-tattoo': [
    ['Which tattoo colours last the longest?', 'Darker and stronger colours, such as black, deep blue and rich red, usually hold better than pastels, yellow and white. Black in the design also helps it stay readable. Sun is the main cause of fading, so use SPF 50+ once the tattoo has healed.'],
    ['Do colour tattoos work on darker skin?', 'Yes. Rich, saturated colours and good contrast usually show best on deeper skin tones, while pastels may be harder to see. Your artist will choose a palette for your skin, instead of copying the colours in a reference photo. Ask to see healed examples when you talk through the design.'],
  ],
  'cover-up-tattoo-artist': [
    ['Can a cover up tattoo artist hide any tattoo?', 'Many can be hidden, but it depends on how dark, dense and large the old tattoo is. New ink mixes with what is already there, so light colours cannot hide solid black. Send a clear photo in natural light. If the tattoo is very dark, we may suggest laser fading first.'],
    ['How much bigger will a cover-up tattoo be?', 'Expect it to be larger than the original, often by around a third or more. The extra space lets your artist place darker areas over the old ink and draw the eye elsewhere. If you love parts of the current tattoo, a rework may be possible instead.'],
  ],
  'custom-tattoo-artist': [
    ['How does a custom tattoo artist plan my design?', 'You send your idea, references, placement and rough size. An artist reviews it within 24 to 48 hours and talks through what will work. The design is finalised before your session or at the start of it, and you approve the stencil on your skin before tattooing begins.'],
    ['When will I see my tattoo design?', 'Custom sketches are finalised before your session or at the start of it. Your artist places a stencil on your skin, so you can check the size, angle and details in a mirror. Small changes are fine at that point. Mention any major change as early as you can.'],
  ],
  'ear-lobe-piercing': [
    ['How long does an ear lobe piercing take to heal?', 'It usually takes six to eight weeks to heal. Spray it with sterile saline each day, keep hair products away from it, and avoid sleeping on it. Come back at about four weeks, so we can check the post and swap it for a shorter one if the swelling has gone.'],
    ['Can children get their ears pierced?', 'We may be able to pierce ear lobes for a minor if a parent or legal guardian attends, shows matching photo ID and gives written consent. Tell us the child\'s age when you book, so we can confirm. We use a sterile needle, never a piercing gun.'],
  ],
  'helix-cartilage-piercings': [
    ['How long do helix cartilage piercings take to heal?', 'Helix cartilage piercings take about six to nine months to heal fully. They can look settled much earlier, but the inside is still healing. Clean with sterile saline, do not sleep on that side, and come back for a shorter post once the early swelling has gone down.'],
    ['Can I start a helix piercing with a hoop?', 'We start with a flat-back stud, because it moves less and leaves room for swelling. A hoop can turn and irritate cartilage while it heals. Once the piercing has fully healed, we can measure your ear and fit a snug ring.'],
  ],
  'conch-piercings': [
    ['Do conch piercings hurt?', 'You will feel a short, firm pressure followed by an ache, because the needle passes through thicker cartilage. The piercing itself takes only a moment. The ear may be sore for a few days, so avoid pressing on it and sleep on the other side.'],
    ['When can I wear a ring?', 'Conch piercings need to heal fully before a ring goes in, which usually takes six to nine months. We start with a flat-back stud so there is less movement. When it is ready, we can measure your ear for a ring that wraps around the edge without pressing on it.'],
  ],
  'daith-piercing': [
    ['Can a daith help with migraines?', 'There is no reliable medical evidence that it treats migraines. Some people say it helped them, but we do not offer it as a treatment. Please talk to your doctor about migraines, and choose a daith because you like how it looks.'],
    ['Can I wear earbuds with a new daith?', 'Avoid in-ear earbuds on that side for at least the first eight weeks. They can press on the jewellery and carry bacteria into the piercing. Over-ear headphones may be easier if they do not touch it. A daith can take six to twelve months to heal fully.'],
  ],
  'septum-piercing': [
    ['Can I hide a septum ring at work?', 'Yes. We usually fit a circular barbell, which can be turned up inside the nostrils so that it is hard to see. Handle it gently and with clean hands while it heals. Tell us when you book if you need to hide it, so we can choose suitable jewellery.'],
    ['How long does a septum piercing take to heal?', 'It usually takes six to eight weeks for the main healing. It goes through a thin strip of soft tissue, not the hard cartilage, when your anatomy allows it. Clean it with sterile saline and avoid changing the jewellery too early.'],
  ],
  'nose-piercing': [
    ['How long does a nose piercing take to heal?', 'A nose piercing through the nostril usually takes three to four months to heal. Use sterile saline each day, and be careful with towels, make-up and face wash. Do not swap the jewellery early, because the hole can start to close quickly when it is new.'],
    ['Can I get a nose ring straight away?', 'We recommend starting with a flat-back stud, because it moves less and is easier to keep clean. A ring can slide and irritate the piercing. Once it has healed, usually after three to four months, we can fit a hoop in the right size.'],
  ],
  'belly-button-piercing': [
    ['Can anyone get a belly button piercing?', 'Not everyone has the right shape for a standard navel piercing. We check your navel while you stand and sit, because it needs a clear fold of skin. If yours folds inward when you sit, a floating navel piercing with a flat lower disc may be an option.'],
    ['How long does a navel piercing take to heal?', 'A navel piercing usually takes six to nine months to heal, partly because waistbands rub against it. Wear loose or lower-waisted clothing, clean it with sterile saline and avoid pools and spas early on. Contact us if the jewellery feels tight or sits at an angle.'],
  ],
  'dermal-piercing': [
    ['Is a dermal piercing permanent?', 'No. A dermal piercing can stay in for years, but the body can also push it out over time. It sits on a small anchor under the skin and should be removed by a professional. It may leave a small mark. Avoid catching it on clothes, towels or hair.'],
    ['Where can a dermal piercing be placed?', 'Flat areas with little movement work best, such as the upper chest, collarbone, hip or lower back. Places that bend or rub are more likely to reject it. We check the skin and how you move before agreeing on a spot. Healing usually takes 8 to 12 weeks.'],
  ],
  'piercing-jewellery': [
    ['When should I downsize my piercing jewellery?', 'Usually three to six weeks after the piercing, once the swelling has gone down. The first post is longer on purpose. If you leave it in too long, it can catch and tilt the piercing. We measure the area and fit a shorter post at a quick appointment.'],
    ['Can you fit jewellery I bought elsewhere?', 'Ask us first, whether it is septum jewellery or ear piercing jewellery, and send a photo with the size and material. For a healing piercing, we need to know that the jewellery is safe, the right length and can be sterilised. We offer implant-grade ASTM F136 titanium and solid 14k gold if yours is not suitable.'],
  ],
};

export function getServiceFaqs(service) {
  const name = service.name.replace(/ (Piercing|Tattoo)$/, '');
  const isPiercing = service.category === 'Piercing';
  const isFitting = service.slug === 'piercing-jewellery';
  const what = isFitting ? 'jewellery styling or downsizing' : `${/^[AEIOU]/.test(name) ? 'an' : 'a'} ${name.toLowerCase()} ${isPiercing ? 'piercing' : 'tattoo'}`
    .replace('a cover-ups & reworks tattoo', 'a cover-up or rework')
    .replace('portraits tattoo', 'portrait tattoo')
    .replace('japanese', 'Japanese')
    .replace('helix & cartilage piercing', 'helix or cartilage piercing')
    .replace('navel / belly button', 'navel')
    .replace('microdermal & surface piercing', 'microdermal or surface piercing');
  const price = `$${service.priceFrom.toLocaleString('en-AU')} AUD`;
  const cost = {
    q: `How much does ${what} cost in Bundaberg?`,
    a: isFitting
      ? `Appointments start from ${price}. The final price depends on the jewellery you choose, as titanium and solid gold cost more than a simple post change. We measure first and tell you the total before fitting anything.`
      : isPiercing
        ? `Prices start from ${price}, including a consultation, an anatomy check and surgical steel jewellery. Titanium and 14k gold cost extra. We confirm the total before your appointment, so you know what you are paying.`
        : `Prices start from ${price}. Your quote depends on size, detail, placement and how much session time is needed. Send your idea with a rough size, and an artist will review it within 24 to 48 hours. The $300 AUD deposit comes off the final price.`,
    href: `/book-tattoo-studio-near-me/?service=${encodeURIComponent(service.name)}`,
    link: 'Request a booking',
  };
  const id = isPiercing ? { ...AGE, q: 'What ID do I need for a piercing?', a: 'Bring current government photo ID. For eligible piercings on a minor, a parent or legal guardian must attend in person with matching photo ID and give written consent. Tell us the age of the client when you book, so we can confirm whether the piercing is allowed.' } : AGE;
  return {
    title: isFitting ? 'Jewellery Styling & Downsizing FAQs' : `${name} ${isPiercing ? 'Piercing' : 'Tattoo'} FAQs`
      .replace('Reworks Tattoo', 'Reworks')
      .replace('Portraits', 'Portrait'),
    items: [...SERVICE_FAQS[service.slug].map(([q, a]) => ({ q, a })), cost, ...(isFitting ? [] : [id])],
  };
}

const ARTIST_FAQS = {
  'sami-grace-atkins-fine-line-tattoo-artist': [
    ['What tattoo styles does Sami Grace Atkins do?', 'Sami specialises in fine line and micro-tattoos, black and grey realism, and illustrative and floral work. Sami is the lead artist and owner of The Tattoo House and has more than eight years of professional tattooing experience. Send your idea and Sami can tell you whether it suits one of these styles.'],
    ['Should I choose a fine line tattoo artist for my first tattoo?', 'Sami is a good fit if you want something small, delicate or floral, because fine line is one of their main styles. Tell us it is your first tattoo in the booking form. You will have time to ask questions, check the stencil and take breaks during the session.'],
  ],
  'mikaela-atkins-realism-tattoo-artist': [
    ['What tattoo styles does Mikaela Atkins do?', 'Mikaela is a senior resident artist who works mainly in colour realism, neotraditional and Japanese fusion. Custom colour pieces are a particular focus. If you want strong colour, flowing backgrounds or a larger composition, Mikaela is a good person to ask for.'],
    ['Can a realism tattoo artist design a custom colour sleeve?', 'Yes. Send photos of your arm, any existing tattoos and the subjects you like. A sleeve is planned as one design, then tattooed over several full-day sessions with healing time in between. Mikaela will talk through colour, background and the order of sessions with you.'],
  ],
  'shannon-cooney-piercers-near-me': [
    ['How do I choose between piercers near me?', 'When you compare piercers near me, ask about needles, sterile jewellery and healing checks. Shannon pierces by appointment in Bundaberg with single-use needles, and can check your anatomy before you decide on a placement.'],
    ['What does Shannon Cooney specialise in?', 'Shannon is a resident tattoo artist and body piercer. Their tattoo work covers American traditional, blackwork, dotwork and cover-ups. Their piercing work includes ear, nose and body piercings, plus jewellery changes. Shannon is the artist to ask for if you want help with both.'],
    ['Can Shannon cover up my old tattoo?', 'Quite possibly. Send a clear photo taken in natural light, with the size and any designs you like. Shannon will check how dark the old ink is and what could go over it. Cover-ups are normally larger than the original, so be flexible about size and subject.'],
  ],
};

export function getArtistFaqs(artist) {
  const first = artist.name.split(' ')[0];
  return {
    title: `Booking With ${first}: Common Questions`,
    items: [
      ...ARTIST_FAQS[artist.slug].map(([q, a]) => ({ q, a })),
      {
        q: `How much does ${first} charge?`,
        a: `${first}'s tattoo rate starts from $${artist.rate} AUD an hour. Small pieces are usually quoted as a set price, and larger work is booked as a half or full day. You will get a quote after your brief has been reviewed, and the $300 AUD deposit comes off the final price.`,
        href: `/book-tattoo-studio-near-me/?artist=${encodeURIComponent(artist.name)}`,
        link: `Book with ${first}`,
      },
      AGE,
    ],
  };
}

export const BLOG_FAQS = {
  'best-place-to-get-first-tattoo-bundaberg': [
    { q: 'What should I eat before a first tattoo?', a: 'Eat a proper meal with protein and carbohydrates one to two hours before you arrive, and bring a snack and water for longer sessions. Do not come on an empty stomach. Avoid alcohol for at least 24 hours beforehand, because it can increase bleeding and make sitting still harder.', href: '/preparing-for-a-tattoo/', link: 'See the full checklist' },
    { q: 'What ID do I need for a tattoo in Queensland?', a: "Bring current government photo ID, such as a driver's licence, proof of age card or passport. You must be 18 or older, and a parent's permission does not change that. If you arrive without valid ID, we cannot tattoo you and the deposit may be forfeited." },
    DEPOSIT,
    { q: 'What is the best place to get a first tattoo on the body?', a: 'A small or medium design on an easy area, such as the outer forearm, upper arm or calf, is a sensible start. Choose something you have liked for a while. Fine line and simple traditional designs are popular first tattoos, and your artist can help with size and placement.', href: '/services/fine-line-tattoos/', link: 'See fine line tattoos' },
  ],
  'mobile-tattoo-artist-services-australia-wide': [
    { q: 'Are mobile tattoo artists safe?', a: 'They can be, if they work to the same hygiene standard as a studio. Our artists bring single-use needles, sterile supplies and fresh barriers, and they check the space first. Ask any mobile artist how they sterilise equipment, dispose of needles and meet the rules in your state.' },
    { q: 'How much does a mobile tattoo artist cost?', a: 'You pay for the tattoo and for the travel. The tattoo is priced by size, detail and time, as it would be in the studio. Travel depends on your location and may include flights, transport and accommodation. We quote both parts before you decide.', href: '/tattoo-near-me/', link: 'See tattoo styles and prices' },
    { q: 'Can a group book a mobile tattoo session?', a: 'Yes. A group booking can make the trip more practical, because the artist completes several pieces in one visit. Each person sends their own design, placement and size. Everyone being tattooed must be 18 or older and have their own current photo ID.', href: '/book-tattoo-studio-near-me/', link: 'Send a mobile request' },
    { q: 'What do I need to provide at home?', a: 'A clean, well-lit space with room for a portable bed, a power point, hand-washing facilities and a surface that can be wiped down. Keep pets, children and visitors away during the session. We go through the details with you before the appointment is confirmed.' },
  ],
  'tattoo-healing-process-days-1-to-42': [
    { q: 'Is peeling part of the tattoo healing process?', a: 'Yes. Most tattoos start to flake between days four and fourteen, a bit like mild sunburn. Coloured flakes are normal too. Let the skin fall away by itself, wash gently and use a very thin layer of moisturiser. Picking can remove ink and leave a patchy area.' },
    { q: 'When can I go back in the ocean or pool?', a: 'Wait until the skin has fully closed, which usually takes at least two to three weeks. Pools, spas, rivers and the ocean can carry bacteria and soften healing skin. Piercings need longer care, so ask us before swimming if yours is still tender or producing fluid.' },
    { q: 'When should I change my piercing jewellery?', a: 'Do not swap it yourself during early healing. We usually check the post at four to six weeks and fit a shorter one if the swelling has gone. Decorative changes should wait until the piercing has healed, which can take six to nine months or longer for cartilage.', href: '/services/piercing-jewellery/', link: 'See downsizing appointments' },
    { q: 'Do I need a tattoo touch-up?', a: 'Wait until the tattoo has fully healed before deciding, because fresh ink can look uneven. Then check it in natural light. Minor touch-ups on eligible sessions are complimentary within three months of initial healing. Send us a clear photo if you see a gap or light patch.', href: '/contact-tattoo-shop-bundaberg/', link: 'Send us a photo' },
  ],
  'fine-line-realism-tattoo-or-black-and-grey': [
    { q: 'Is fine line or black and grey realism cheaper?', a: 'Fine line usually costs less, because the designs are smaller and quicker. Our fine line work starts from $150 AUD, and black and grey starts from $600. A large, detailed fine line piece can still cost more than a small shaded one, so ask for a quote on your own design.', href: '/services/black-and-grey-realism-tattoos/', link: 'See black and grey tattoos' },
    { q: 'Which style lasts longer?', a: 'Black and grey realism with strong contrast generally stays readable for longer. Fine line can also last, but thin strokes soften sooner, especially on hands, fingers and feet. Size, placement, sun and aftercare matter for both. A touch-up can refresh either style after a few years.', href: '/services/fine-line-tattoos/', link: 'See fine line tattoos' },
    { q: 'Can I get a fine line realism tattoo?', a: 'Yes. A realistic flower or animal can sit alongside fine line stems, lettering or geometric details. It works best when one style leads and the other supports it. Your artist will plan the contrast and spacing so that the lighter lines do not disappear beside the shading.', href: '/services/realism-tattoo/', link: 'See realism tattoos' },
    { q: 'Which artist does fine line and realism?', a: 'Sami Grace Atkins works in both fine line and black and grey realism, so is a good starting point if you are undecided. Send your idea, the placement and a rough size. Sami can tell you which style will suit the design and how large it should be.', href: '/artists/sami-grace-atkins-fine-line-tattoo-artist/', link: "View Sami's profile" },
  ],
};
