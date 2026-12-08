// ALL the copy and links for the site. Edit text here, not in the components.
// Copy comes word-for-word from copy.md (the client's company profile).

export const site = {
  name: "Seyi Israel Music Ltd",
  shortName: "Seyi Israel Music",
  meta: {
    title: "Seyi Israel Music Ltd | Record Label, Music Producers and Live Performance",
    description:
      "Seyi Israel Music Ltd is a UK independent gospel record label, music production company and creative studio dedicated to discovering, developing and promoting exceptional musical talent.",
  },
  location: { label: "Derby, UK", timeZone: "Europe/London" },
  address: ["18 Selborne Street", "Derby DE24 8WF", "United Kingdom"],
  companyNumber: "17103741", // Companies House

  email: "seyiisrael@gmail.com",
  phone: "+44 7726 735277",
  // TODO: add real links. Entries with an empty href are hidden.
  socials: [
    { label: "YouTube", href: "https://www.youtube.com/@officialseyiisrael" },
    { label: "Spotify", href: "https://open.spotify.com/artist/3IDJfcUO5QlnOGysjHSDOH" },
    { label: "Apple Music", href: "" },
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
  ],
  // Line shown above the Spotify / YouTube buttons.
  listenIntro: "Click below to stream or view some of our music productions on Spotify and YouTube.",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Core Services", href: "/services" },
  { label: "Collaborations", href: "/partnerships" },
  { label: "Seyi Israel", href: "/seyi-israel" },
];

// Footer "Navigation" column: the pages plus the home-page sections.
export const footerNav = [
  { label: "Home", href: "/" },
  { label: "Core Services", href: "/services" },
  { label: "Collaborations", href: "/partnerships" },
  { label: "About Seyi Israel", href: "/seyi-israel" },
  { label: "Mission & Values", href: "/#mission" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  word: "Gospel.music.genre",
  kicker: ["Record Label", "Producers", "Music Studio", "Live Performance"],
  kickerNote: "inspirational music",
  lead: "We combine creativity, gospel music, and artistry to create sounds that uplifts, inspires, and engages",
  leadAccent: "diverse audiences.",
  marquee: "Work With Us",
};

export const about = {
  label: "Who We Are",
  // From "About the Company (1).pdf" (client, 3 Dec 2026).
  lead:
    "Seyi Israel Music Ltd is a UK independent gospel record label, music production company and creative studio dedicated to discovering, developing and promoting exceptional musical talent.",
  body: [
    "Driven by creativity and the transformative power of music, we provide professional music production, recording, artist development, creative direction, project management and entertainment services.",
    "Our growing portfolio of gospel artists and productions reaches audiences across the UK, Nigeria and internationally. Over recent years, our catalogue has generated approximately 10 million cumulative streams and views across major digital platforms.",
    "We empower artists to develop their sound, share their message and build sustainable musical careers through excellence, collaboration and purposeful creativity.",
  ],
  image: { file: "about-studio.jpg", alt: "Recording session in the Seyi Israel Music studio", caption: "Our studio" },
  tags: [
    "Artist development",
    "Music production",
    "Project management",
    "Live performance",
    "Media engagement",
    "Event management",
  ],
  // Client asked (2 Dec) not to mention the founding year/country or a UK expansion date.
  stats: [
    { value: "10M+", label: "Streams & views" },
    { value: "6", label: "Core services" },
    { value: "100", label: "Voice community choir directed" },
  ],
  founder: { name: "Seyi Israel", role: "Founder & CEO · Recording artist, songwriter & producer", href: "/seyi-israel" },
};

export const services = {
  label: "What We Do",
  title: "Seyi Israel Music Ltd operates across multiple interconnected areas:",
  items: [
    {
      title: "Music Production & Distribution",
      points: [
        "Recording, producing, and releasing original music",
        "Managing streaming, digital distribution, and music media content",
        "Developing portfolios for emerging artists",
      ],
      tags: ["Recording", "Distribution", "Streaming"],
      image: "service-production.jpg",
    },
    {
      title: "Music Project Management & Live Events",
      points: [
        "Managing music projects, concerts, and live performances",
        "Coordinating production, logistics, and creative direction",
        "Organizing gospel music nights, concerts, and talent showcases",
      ],
      tags: ["Concerts", "Gospel music nights", "Showcases"],
      image: "service-live.jpg",
    },
    {
      title: "Talent Discovery & Development",
      points: [
        "Identifying and mentoring emerging artists and gospel music leaders",
        "Delivering structured workshops for personal transformation and confidence-building",
        "Fostering creative expression, emotional wellbeing, and vocational skill development",
      ],
      tags: ["Mentorship", "Gospel artists", "Wellbeing"],
      image: "service-talent.jpg",
    },
    {
      title: "Workshops & Skills Training",
      intro: "Participants engage in practical workshops that include:",
      points: [
        "Songwriting and music production",
        "Performance and creative collaboration",
        "Creative entrepreneurship",
        "Music business fundamentals",
        "Digital marketing and personal branding",
      ],
      tags: ["Songwriting", "Music business", "Branding"],
      image: "service-workshops.jpg",
    },
    {
      title: "Media & Creative Engagement",
      points: [
        "Developing music media content for social platforms, broadcast, and streaming",
        "Managing public relations, content creation, and digital engagement",
      ],
      tags: ["Content", "Broadcast", "PR"],
      image: "service-media.jpg",
    },
  ],
};

export const vision = {
  label: "Our Vision",
  text:
    "To become a leading UK-based music company that inspires through gospel music, nurtures talent, and creates global impact through music, while empowering artists and communities to reach their full creative potential.",
};

export const mission = {
  label: "Our Mission",
  title: "To raise gospel singers, empower artists, and impact communities through music by:",
  items: [
    "Producing and distributing professional music across multiple genres",
    "Managing music projects, live performances, concerts, and all music media",
    "Providing mentorship, talent discovery, and development for emerging artists",
    "Organizing live events, gospel music sessions, and workshops",
    "Equipping participants with vocational and employable skills in the music industry",
  ],
};

export const values = {
  label: "Our Values",
  items: [
    { title: "Creativity", text: "Encouraging artistic expression and innovation" },
    { title: "Integrity", text: "Upholding high ethical and professional standards" },
    { title: "Excellence", text: "Delivering high-quality music, workshops, and events" },
    { title: "Empowerment", text: "Developing artists and leaders for sustainable careers" },
    { title: "Transformation", text: "Supporting personal growth and community impact" },
  ],
};

export const governance = {
  label: "Governance",
  text:
    "Seyi Israel Music Ltd is governed by a board of directors, ensuring compliance with UK company law, ethical business practice, and safeguarding standards. All operations—including production, talent mentoring, live events, and media management—are overseen to maintain professional standards and financial transparency.",
  activities: [
    "Performing arts",
    "Sound recording and music publishing activities",
    "Organisation of conventions, concerts, and shows",
    "Motion picture, video, television programme production activities",
  ],
};

export const contact = {
  label: "Work With Us",
  title: "Bring high-quality, faith-inspired music to global audiences.",
  form: {
    title: "Send us a message",
    button: "Send Message",
    // Where messages go. Falls back to CONTACT_TO in the environment (see README).
    to: "seyiisrael@gmail.com",
    confirmation: "Thank you. Your message has been sent and we'll be in touch soon.",
    error: "Sorry, your message couldn't be sent right now. Please try again shortly.",
    // Shown under the submit button, followed by a link to /privacy
    privacyNote: "We'll only use your details to reply to your message.",
    interests: [
      { value: "production", label: "Music production & distribution" },
      { value: "events", label: "Project management & live events" },
      { value: "talent", label: "Talent discovery & development" },
      { value: "workshops", label: "Workshops & skills training" },
      { value: "media", label: "Media & creative engagement" },
      { value: "partnership", label: "Partnerships & collaborative productions" },
      { value: "other", label: "Something else" },
    ],
  },
};
