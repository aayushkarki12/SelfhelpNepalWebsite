/* =============================================================================
 * SITE CONFIGURATION — single source of truth for brand, copy, images & metrics
 * -----------------------------------------------------------------------------
 * INTERNAL DEVELOPMENT NOTE — DEMONSTRATION CONTENT
 * Everything here is placeholder content for a visual proposal. The
 * organisation name, mission, programmes, statistics, leadership roles and
 * contact details are ILLUSTRATIVE ONLY and are not verified facts.
 *
 *  - Photographs are licensed stock (Unsplash License) featuring models in
 *    stock shoots. They are NOT the organisation's beneficiaries. Replace with
 *    the organisation's own consented photography before launch.
 *  - No real beneficiary names, stories, addresses, documents or medical
 *    information appear anywhere in this project.
 *  - All metrics are demonstration figures.
 *
 * Text wrapped in *asterisks* is set in the italic accent serif.
 * To go live: replace values below with approved content and set
 * demo.showNotes to false.
 * ========================================================================== */

window.SITE_CONFIG = {
  /* ---------------------------------------------------------------- DEMO -- */
  demo: {
    showNotes: true,
    metricsNote: "Figures shown are illustrative and will be replaced with verified data.",
    programmesNote: "Programme areas shown are illustrative examples for review.",
    footerNote: "Content is illustrative and pending organisational approval. Photography: licensed stock."
  },

  /* --------------------------------------------------------------- BRAND -- */
  org: {
    name: "Self-Help Nepal",              // Organisation name (confirm official styling)
    legalName: "Self-Help Nepal",
    wordmark: ["self-help", "nepal"],     // nav/footer wordmark: bold part + italic part
    nativeName: "सेल्फ-हेल्प नेपाल",        // Devanagari transliteration of the name
    meaning: "Self-Help Nepal · in Nepali",
    tagline: "Helping every child climb higher.",
    location: "Kathmandu Valley, Nepal",
    logoSrc: ""                           // optional image; blank = built-in lamp mark
  },

  /* --------------------------------------------------------------- THEME -- */
  theme: {
    // Warm "lokta paper & sindur" palette — swap these hex values to rebrand the whole site.
    colors: {
      paper:      "#F3ECDF",   // page background (handmade lokta paper)
      paperDeep:  "#E9DFCC",   // alternate section background
      card:       "#FBF8F1",   // cards, nav pill
      ink:        "#15120E",   // headings & body text
      inkSoft:    "#4A4339",   // secondary text
      mute:       "#8A8173",   // labels, captions
      line:       "#DDD2BE",   // hairlines & borders
      accent:     "#D2461E",   // primary accent — sindur vermilion
      accentDeep: "#A8331A",   // hover / pressed
      sun:        "#E9A23B",   // secondary — marigold
      lapis:      "#2E4A9E",   // small tags
      malachite:  "#2F7A57",   // small tags
      night:      "#17130F"    // dark sections & footer
    }
  },



  /* ------------------------------------------------------------- CONTACT -- */
  contact: {
    email: "hello@example.org",
    phone: "+977 1 000 0000",
    hours: "Sun – Fri · 10:00 – 17:00 NPT",
    ctaLabel: "Get in touch",
    social: [
      { label: "Facebook",  href: "#" },
      { label: "Instagram", href: "#" },
      { label: "LinkedIn",  href: "#" }
    ]
  },

  nav: [
    { label: "Home",     href: "index.html",    id: "home" },
    { label: "About",    href: "about.html",    id: "about" },
    { label: "Our Work", href: "our-work.html", id: "work" }
  ],

  /* -------------------------------------------------------------- IMAGES -- */
  images: {
    classroom:   { src: "assets/photos/classroom-writing.jpg",  alt: "Two schoolboys in blue uniforms writing in their notebooks" },
    writing:     { src: "assets/photos/boys-writing-close.jpg", alt: "Close view of young students concentrating on their writing" },
    girls:       { src: "assets/photos/girls-studying.jpg",     alt: "Two schoolgirls studying together at a classroom desk" },
    classWide:   { src: "assets/photos/classroom-wide.jpg",     alt: "A classroom of young students seated at their desks" },
    booksDesk:   { src: "assets/photos/boys-books.jpg",         alt: "Two young students reading at a classroom table" },
    reader:      { src: "assets/photos/library-reader.jpg",     alt: "A young girl absorbed in a picture book on library stairs" },
    nutrition:   { src: "assets/photos/nutrition-corner.jpg",   alt: "Children exploring a colourful nutrition-corner learning display" },
    school:      { src: "assets/photos/school-golden.jpg",      alt: "A hillside school building and courtyard in golden evening light" },
    joy:         { src: "assets/photos/girl-books-bw.jpg",      alt: "Black-and-white photo of two smiling girls, one balancing books on her head" },
    sisters:     { src: "assets/photos/three-girls.jpg",        alt: "Three smiling girls in bright red clothes standing together" },
    hands:       { src: "assets/photos/hands-reading.jpg",      alt: "An adult and a child's hands sharing a storybook on a wooden table" },
    sunset:      { src: "assets/photos/reader-sunset.jpg",      alt: "Silhouette of a child reading beneath a tree at sunset" },
    friends:     { src: "assets/photos/friends-cheer.jpg",      alt: "A cheerful group of schoolchildren waving at the camera" },
    trio:        { src: "assets/photos/three-friends.jpg",      alt: "Three young friends laughing together indoors" }
  },

  /* ------------------------------------------------------------- METRICS -- */
  metrics: [
    { value: 1200, suffix: "+", label: "Children supported in learning" },
    { value: 38,   suffix: "",  label: "Partner schools & centres" },
    { value: 95,   suffix: "%", label: "Students moving up a grade" },
    { value: 16,   suffix: "",  label: "Districts in our network" }
  ],

  /* ---------------------------------------------------------- PROGRAMMES -- */
  // color: accent | lapis | malachite | sun
  programmes: [
    {
      id: "early-learning", code: "P·01", tag: "Ages 3–8", color: "sun",
      title: "Early *learning*",
      summary: "Play-based foundations in literacy and numeracy so children arrive at school curious and ready.",
      body: "Community learning corners with storybooks, manipulatives and trained facilitators. Parents join sessions, so learning continues at home.",
      points: ["Mother-tongue storytelling", "Facilitator training", "Take-home reading kits"],
      image: "reader"
    },
    {
      id: "school-support", code: "P·02", tag: "Ages 6–16", color: "lapis",
      title: "School *support*",
      summary: "Supplies, tutoring and need-based scholarships that keep children in classrooms.",
      body: "We work alongside public schools to close the gaps that push children out, from uniforms and stationery to after-school tutoring and exam-year guidance.",
      points: ["Learning materials & uniforms", "After-school tutoring clubs", "Secondary transition support"],
      image: "girls"
    },
    {
      id: "safe-spaces", code: "P·03", tag: "Every day", color: "malachite",
      title: "Safe *spaces*",
      summary: "Caring, protected environments where children can rest, eat, play and be heard.",
      body: "Every space follows clear safeguarding standards. Trained caregivers provide routine, nutritious meals and a trusted adult to talk to, with confidential referral pathways when needed.",
      points: ["Safeguarding-trained caregivers", "Daily nutrition & routine", "Confidential referrals"],
      image: "nutrition"
    },
    {
      id: "youth", code: "P·04", tag: "Ages 13–18", color: "accent",
      title: "Youth *pathways*",
      summary: "Confidence, digital literacy and mentoring for adolescents preparing for adulthood.",
      body: "Peer leadership clubs, digital skills workshops and career conversations with local professionals help young people make informed choices about their future.",
      points: ["Peer leadership clubs", "Digital & financial literacy", "Mentoring & vocational exposure"],
      image: "joy"
    },
    {
      id: "families", code: "P·05", tag: "Whole community", color: "lapis",
      title: "Family *strengthening*",
      summary: "Supporting the adults around each child so progress lasts beyond our programmes.",
      body: "Parent circles, savings groups and child-rights sessions help families and community leaders become lasting champions for education and protection.",
      points: ["Parent learning circles", "Child-protection committees", "Livelihood & savings groups"],
      image: "hands"
    }
  ],

  values: [
    { title: "Child *first*",      text: "Every decision begins with the safety, dignity and best interest of the child." },
    { title: "Deep *respect*",     text: "We work with communities, honouring local knowledge, language and culture." },
    { title: "Open *books*",       text: "We are transparent about how we work, what we spend and what we learn." },
    { title: "Real *partnership*", text: "Lasting change comes from schools, families and local government together." },
    { title: "Built to *last*",    text: "We grow local capacity so progress continues long after we step back." }
  ],

  // Role placeholders — names and profiles to be supplied by management.
  leadership: [
    { initials: "BC", role: "Chairperson",        sub: "Board of Trustees", text: "Strategic oversight and accountability to the mission." },
    { initials: "ED", role: "Executive Director", sub: "Leadership team",   text: "Operations, partnerships and programme delivery." },
    { initials: "HP", role: "Head of Programmes", sub: "Leadership team",   text: "Programme quality, monitoring and learning." },
    { initials: "SL", role: "Safeguarding Lead",  sub: "Leadership team",   text: "Child-protection policy, training and reporting." }
  ],

  /* --------------------------------------------------------------- PAGES -- */
  pages: {
    home: {
      title: "Home",
      hero: {
        badge: "A non-profit for children in Nepal",
        title: "Every child deserves a *safe place* to learn.",
        lead: "We walk alongside children, families and schools across Nepal, opening doors to education, care and belonging, one community at a time.",
        primaryCta: { label: "See our work", href: "our-work.html" },
        secondaryCta: { label: "Who we are", href: "about.html" },
        checks: ["Learning", "Protection", "Belonging"],
        cards: [
          { image: "girls",     caption: "Classroom · 09:40", tag: "Learn" },
          { image: "reader",    caption: "Reading corner",     tag: "Read" },
          { image: "classroom", caption: "Homework club",      tag: "Focus" },
          { image: "sisters",   caption: "After school",       tag: "Belong" },
          { image: "nutrition", caption: "Nutrition corner",   tag: "Grow" }
        ]
      },
      marquee: ["Storybooks", "Safe spaces", "Warm meals", "Mentors", "Parent circles", "Exam support", "Play", "Belonging", "Scholarships", "Trusted adults"],
      why: {
        label: "Why we exist",
        title: "Talent is everywhere. *Opportunity* isn't.",
        lead: "A child's future shouldn't be decided by where they were born.",
        cta: "See how we help",
        items: [
          { title: "Distance keeps children out.", text: "In hill communities the walk to school can take hours. Without support, many children simply stop going." },
          { title: "Hardship pulls them away.", text: "When families struggle, older children are needed at home or at work, and learning is the first thing lost." },
          { title: "Safety comes before learning.", text: "Children can't focus when they're hungry, unsafe or have no trusted adult to turn to." },
          { title: "Communities hold the answer.", text: "When families, schools and local leaders work together, children stay in school and thrive." }
        ]
      },
      day: {
        label: "A day at a learning centre",
        title: "Small moments, *every day*.",
        lead: "An illustrative day in one of our community learning centres.",
        steps: [
          { time: "07:30", title: "Arrive *safely*",       text: "Caregivers greet every child by name. Attendance is noted; absences are followed up kindly.", image: "friends",   chip: "Attendance" },
          { time: "08:15", title: "Eat *together*",        text: "A warm, nutritious breakfast, because no one learns well on an empty stomach.",                image: "nutrition", chip: "Nutrition" },
          { time: "09:00", title: "Learn *at their pace*", text: "Small groups, mother-tongue support and patient tutors for reading, maths and homework.",       image: "girls",     chip: "Learning" },
          { time: "13:00", title: "Play *freely*",         text: "Games, art and music. Play builds confidence, friendship and resilience.",                      image: "joy",       chip: "Wellbeing" },
          { time: "15:00", title: "Be *heard*",            text: "Circle time with a trusted adult. Every voice counts, and every concern is taken seriously.",   image: "trio",      chip: "Safeguarding" },
          { time: "16:30", title: "Go home *proud*",       text: "Books in bags, families updated, and tomorrow already something to look forward to.",          image: "sunset",    chip: "Family" }
        ]
      },
      flow: {
        label: "How support reaches a child",
        title: "Many hands, *one child*.",
        lead: "We connect the people and institutions around a child, so support is consistent at home, at school and in the community.",
        inputs: [
          { title: "Families",         sub: "Parents & guardians" },
          { title: "Schools",          sub: "Teachers & heads" },
          { title: "Local government", sub: "Wards & municipalities" },
          { title: "Partners",         sub: "Donors & volunteers" }
        ],
        hub: { title: "Self-Help Nepal", sub: "Coordinates · trains · safeguards" },
        outputs: [
          { title: "Learning",  sub: "In school, on track",   color: "lapis" },
          { title: "Safety",    sub: "Protected & cared for", color: "malachite" },
          { title: "Belonging", sub: "Seen & supported",      color: "sun" }
        ],
        result: { title: "A child who *thrives*", sub: "Confident · curious · safe" }
      },
      impact: { label: "Our reach", title: "Steady progress, *measured* with care." },
      programmes: { label: "What we do", title: "Programmes built around *the whole child*.", link: "Explore all programmes" },
      safeguard: {
        title: "Children's privacy comes *first*.",
        text: "We never publish identifying images, names or personal stories of the children in our care without informed consent and a protective purpose.",
        link: "Our safeguarding approach"
      },
      cta: {
        label: "Get involved",
        title: "Help us light *the way*.",
        text: "Whether you represent a school, a foundation or simply want to help, we'd love to hear from you.",
        primary: "Start a conversation",
        secondary: "Explore our work"
      }
    },

    about: {
      title: "About",
      hero: {
        badge: "About us",
        title: "Rooted in community. *Guided by care.*",
        lead: "We are a Nepali non-profit working so that every child, whatever their circumstance, can learn, feel safe and build a hopeful future."
      },
      story: {
        label: "Our story",
        text: "Across Nepal, many children face barriers that have nothing to do with their potential. We exist to remove those barriers: patiently, locally, and hand in hand with the families, teachers and leaders who sustain change long after a programme ends."
      },
      mission: { label: "Mission", text: "To ensure every child we serve has quality learning, a *safe, nurturing* environment, and a community that stands behind them." },
      vision:  { label: "Vision",  text: "A Nepal where every child grows up *safe, educated* and empowered to shape their own future." },
      values: { label: "What guides us", title: "Five *commitments*." },
      leadership: { label: "Leadership", title: "The people *accountable*.", text: "Our board and senior team bring together experience in education, child protection, community development and finance. Profiles to follow." },
      safeguarding: {
        label: "Safeguarding",
        title: "Protecting children's *privacy & dignity*.",
        text: "Children's safety comes before visibility. Our safeguarding framework applies to every person and partner who works with us.",
        doc: "Child Safeguarding Framework",
        points: [
          { code: "§1", title: "One policy for everyone", text: "Applies to all staff, volunteers, partners and visitors." },
          { code: "§2", title: "Safe recruitment",        text: "Background checks and mandatory safeguarding training." },
          { code: "§3", title: "Confidential reporting",  text: "Clear, accessible channels for raising any concern." },
          { code: "§4", title: "Data protection",         text: "Strict handling of all personal information and images." }
        ]
      }
    },

    work: {
      title: "Our Work",
      hero: {
        badge: "Our work",
        title: "Programmes that meet children *where they are*.",
        lead: "From a child's first storybook to their first steps into adulthood, five connected programmes support learning, protection and belonging."
      },
      programmes: { label: "Programme areas", title: "Five areas, *one child*." },
      measure: {
        label: "Measuring progress",
        title: "Outcomes, *not activities*.",
        text: "Each programme tracks a few meaningful indicators, reviewed with partners every term.",
        table: {
          columns: ["Indicator", "Target", "Baseline", "Term 1", "Term 2"],
          rows: [
            ["Attendance",             "≥ 90 %", "71 %", "84 %", "92 %"],
            ["Reading at grade level", "≥ 75 %", "48 %", "61 %", "73 %"],
            ["Wellbeing check-ins",    "100 %",  "n/a",    "88 %", "97 %"],
            ["Family engagement",      "≥ 60 %", "22 %", "41 %", "58 %"]
          ],
          footnote: "Demonstration data · format preview only"
        }
      },
      where: {
        label: "Where we work",
        title: "City lanes and *hill villages*.",
        text: "Our work spans dense urban neighbourhoods and remote hill communities, adapting every programme to local language, geography and need.",
        regions: ["Kathmandu Valley", "Central hill districts", "Partner communities nationwide"]
      },
      involve: {
        label: "Get involved",
        title: "There's a place for *you* in this.",
        items: [
          { code: "01", title: "Partner with us",       text: "Schools, foundations and companies can co-create programmes around shared goals." },
          { code: "02", title: "Support a programme",   text: "Fund learning materials, caregivers and community initiatives." },
          { code: "03", title: "Volunteer your skills", text: "Educators, counsellors and professionals can mentor, train or advise." }
        ]
      }
    }
  }
};
