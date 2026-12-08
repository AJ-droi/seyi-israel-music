// Copy for the extra pages: /services, /seyi-israel and /partnerships.
// Taken from the client's PDFs supplied 1 Dec 2026 (About Seyi Israel Music, About Seyi Israel,
// Partnership × Derby Theatre, Partnership × HMP Dovegate). Edit text here, not in the components.

type Item = { title: string; text: string };

/* ------------------------------------------------------------------ /services */
export const servicesPage = {
  meta: {
    title: "Core Services | Seyi Israel Music Ltd",
    description:
      "Music production, recording studio services, artist development, music project management, live performance and musical direction, media and promotion, and event management across the UK, Nigeria and beyond.",
  },
  hero: {
    kicker: "Core Services",
    title: "Where purposeful artistry meets global excellence.",
    lead:
      "Seyi Israel Music exists to discover, develop, and amplify extraordinary musical talent. We operate as an international creative hub, bridging the vibrant musical heritage of West Africa with the dynamic entertainment landscape of the UK and beyond.",
    image: "services-hero.jpg",
    imageAlt: "Seyi Israel and his band performing on a lit concert stage",
  },
  core: {
    // "Our Services" copy from the client (8 Dec 2026). Replaces the earlier six-item list.
    label: "Our Services",
    title: "Seven disciplines, one end-to-end partner for artists, ministries, brands and industry collaborators.",
    items: [
      {
        title: "Music Production",
        image: "core-executive-production.jpg",
        imageAlt: "Seyi Israel directing a live gospel recording with keyboards and choir",
        intro: "Complete music production services, from concept development and composition to arrangement, instrumentation, vocal production, mixing and mastering. We create distinctive sounds that reflect each artist's identity and musical vision.",
      },
      {
        title: "Recording Studio Services",
        image: "core-music-production.jpg",
        imageAlt: "Vocalist recording in a studio booth",
        intro: "Professional vocal recording, instrumental recording, studio sessions, vocal editing, sound engineering and audio preparation for digital distribution.",
      },
      {
        title: "Artist Development",
        image: "core-record-label.jpg",
        imageAlt: "Gospel artist performing, supported by artist development and management",
        intro: "Helping artists refine their musical identity, strengthen their performance skills, develop their repertoire and prepare for professional recording, releases and live engagements.",
      },
      {
        title: "Music Project Management",
        image: "core-project-management.jpg",
        imageAlt: "Packed gospel concert audience with raised hands in front of a lit stage",
        intro: "Strategic coordination of music projects, including production planning, recording schedules, budgeting, collaborations, release timelines and creative team management.",
      },
      {
        title: "Live Performance & Musical Direction",
        image: "core-programme-director.jpg",
        imageAlt: "Seyi Israel leading his band on stage",
        intro: "Live music production, artist performance coordination, worship and concert support, musical direction, backing vocals and stage preparation.",
      },
      {
        title: "Media Engagement & Promotion",
        image: "service-media.jpg",
        imageAlt: "Video crew filming a gospel singer on stage",
        intro: "Artist publicity, media interviews, promotional campaigns, digital content coordination, music release communication and audience engagement.",
      },
      {
        title: "Event Management",
        image: "core-event-management.jpg",
        imageAlt: "One Sound Gospel concert stage with lighting and a full audience",
        intro: "Planning and coordination of music events, gospel concerts, worship gatherings, album launches, artist showcases and live entertainment experiences.",
      },
    ] as { title: string; image: string; imageAlt: string; intro: string; points?: Item[] }[],
  },
  commitment: {
    label: "Our Commitment",
    text:
      "Across Nigeria, the United Kingdom, and the wider global stage, Seyi Israel Music is committed to building a lasting legacy defined by fearless creativity, operational excellence, and purposeful artistry that moves audiences worldwide.",
    image: "vision.jpg",
    imageAlt: "Community choir rehearsal led by Seyi Israel",
  },
};

/* ------------------------------------------------------------------ /seyi-israel */
export const founderPage = {
  meta: {
    title: "About Seyi Israel | Founder & CEO, Seyi Israel Music",
    description:
      "Seyi Israel is a Nigerian-born, UK-based recording artist, songwriter, music producer, executive producer and founder of Seyi Israel Music.",
  },
  hero: {
    kicker: "About Seyi Israel",
    title: "Seyi Israel",
    roles: ["Music Executive", "Recording Artist", "Songwriter", "Music Producer", "Entrepreneur"],
    image: "seyi-israel-stage.jpg",
    imageAlt: "Seyi Israel singing on stage",
  },
  intro: [
    "Seyi Israel, born Ayo-Oluwa Oluwatade, is a Nigerian-born, UK-based recording artist, songwriter, music producer, executive music producer and music entrepreneur, with experience spanning music creation, production, artist development, project management and creative industry leadership.",
    "With a professional journey spanning the United Kingdom and Nigeria, he has built a multifaceted career within the contemporary gospel music industry, combining artistic creativity with business strategy, production management and an understanding of the evolving global music landscape.",
  ],
  career: {
    label: "Music Career",
    title: "A growing catalogue of contemporary gospel, African influence and international production.",
    text: [
      "Seyi Israel has established himself as an independent recording artist and songwriter. His recordings have reached audiences across the United Kingdom, Nigeria, the United States and other international markets, accumulating millions of streams and video views.",
      "As an artist, songwriter and producer, he is involved in the creative process from concept and songwriting through recording, production and release coordination, blending contemporary gospel, Afro-inspired sounds and modern production techniques into a distinctive artistic identity.",
    ],
    discographyLabel: "Notable releases",
    discography: [
      { title: "For You Are Glorious" },
      { title: "No More Veil" },
      { title: "The Steadfast Love" },
      { title: "Your Way" },
      { title: "Miracle Worker" },
    ] as { title: string; note?: string }[],
    images: [
      { file: "seyi-establish-1.jpg", alt: "Seyi Israel singing on stage with his band" },
      { file: "seyi-establish-2.jpg", alt: "Seyi Israel performing with his hand raised" },
    ],
  },
  entrepreneur: {
    label: "Entrepreneurship",
    title: "Founder and Chief Executive Officer of Seyi Israel Music.",
    text:
      "The company was founded to develop musical talent, produce quality recordings, manage creative projects and contribute to the growth of the contemporary gospel music industry. Under his leadership, its work spans:",
    disciplines: [
      { title: "Record Label Management", text: "Music releases, artist development, distribution and promotion." },
      { title: "Executive Music Production", text: "Creative oversight, strategic direction, production coordination and delivery." },
      { title: "Music Production", text: "Musical concepts, songwriting, recording, composition, arrangement and sound." },
      { title: "Music Project Management", text: "Projects coordinated from initial concept through production, release and distribution." },
      { title: "Artist Development & Management", text: "Artistic growth, creative identity, career development and opportunities." },
      { title: "Programme Direction", text: "The creative and operational structure of music programmes and productions." },
      { title: "Event Management", text: "Concerts, music showcases, live productions and industry events." },
    ] as Item[],
  },
  executive: {
    label: "Leadership",
    text: [
      "Seyi Israel brings together the responsibilities of a music executive, creative producer and project manager, with an emphasis on planning, resource coordination, creative direction, production schedules and delivery.",
      "This combination of creative and administrative capability lets him approach every project from both an artistic and a commercial perspective. His long-term objective is to build music operations that support emerging artists, encourage professional collaboration and contribute to the international growth of African contemporary gospel music.",
    ],
  },
  education: {
    label: "Education",
    text:
      "His architectural education provides a strong foundation in design thinking, project development, research, strategic planning and problem-solving, giving him a multidisciplinary outlook across creative, organisational and entrepreneurial work.",
    degrees: [
      { award: "MSc Sustainable Architecture and Healthy Buildings", school: "University of Derby, United Kingdom" },
      { award: "BSc Architecture", school: "Ambrose Alli University, Nigeria" },
    ],
  },
  future: {
    label: "Looking Ahead",
    text:
      "He is focused on strengthening Seyi Israel Music's international operations, developing strategic industry partnerships, expanding its production capabilities and creating platforms for artists and creative professionals to thrive.",
    tagline: "Building creative excellence, developing musical talent and taking African contemporary gospel music beyond borders.",
  },
};

/* ------------------------------------------------------------------ /partnerships */
export const partnershipsPage = {
  meta: {
    title: "Artistic & Creative Collaborations | Seyi Israel Music Ltd",
    description:
      "Gospel artists, music labels and cultural organisations Seyi Israel Music works with, including Eben, Moses Bliss, Promise Paul, Jacki Wright, Derby Theatre, HMP Dovegate and Derby City Vision.",
  },
  hero: {
    kicker: "Collaborations",
    title: "Artistic & Creative Collaborations",
    // From "About the Company (2).pdf" (client, 3 Dec 2026)
    lead:
      "Seyi Israel Music Ltd works with talented gospel artists, established music labels and cultural organisations to produce inspiring music and deliver professional live experiences. Our collaborations span music production, songwriting, artist development, project management, executive production and community engagement, reaching audiences across the UK and internationally.",
    image: "partnerships-hero.jpg",
    imageAlt: "Seyi Israel at the keyboard accompanying the community choir at Derby Market Hall",
  },
  artists: {
    label: "Artists & Music",
    title: "Artists & music collaborations",
    // Eben and Moses Bliss photos supplied by the user (3 Dec 2026). A card with no image shows initials instead.
    items: [
      { name: "Seyi Israel", role: "Founder & Recording Artist", image: "seyi-israel.jpg", href: "/seyi-israel",
        text: "The company's founder and signed gospel artist, whose releases have generated several million streams and views across digital platforms." },
      { name: "Eben", role: "International Gospel Artist", image: "artist-eben.jpg",
        text: "Featured on Seyi Israel's Name Above Everything (2019). Eben's record label, Hammer House Records, also partnered in the executive production." },
      { name: "Moses Bliss", role: "International Gospel Artist", image: "artist-moses-bliss.jpg",
        text: "Featured on This Is Amazing Grace (2020), an impactful collaboration that broadened the song's reach within the gospel music audience." },
      { name: "Promise Paul", role: "Signed Recording Artist & Songwriter", years: "2020–2026", image: "artist-promise-paul.jpg",
        text: "A lead artist and songwriting collaborator whose contributions include No More Veil, a release that has achieved millions of views, alongside other Seyi Israel Music productions." },
      { name: "Jacki Wright", role: "UK Recording Artist", years: "2024", image: "artist-jacki-wright.jpg",
        text: "Supported through music production, artist development and project management, helping shape and deliver her recording projects." },
    ] as { name: string; role: string; text: string; years?: string; image?: string; initials?: string; href?: string }[],
  },
  organisationsLabel: "Organisational & Live Performance Collaborations",
  derby: {
    label: "Derby Theatre",
    partner: "Seyi Israel Music × Derby Theatre",
    title: "Christmas Carol: A Celebration of Community, Music and Theatre",
    facts: [
      { term: "Production supported", value: "Oliver Twist, Christmas 2025" },
      { term: "Performance", value: "Friday 19 December 2025" },
      { term: "Venues", value: "Derby Market Hall and Derby Studio, Derby" },
      { term: "Project duration", value: "Six weeks" },
      { term: "Choir", value: "Approximately 100 performers" },
    ],
    summary: [
      "In December 2025, Seyi Israel Music collaborated with Derby Theatre, under Caroline Barth, Creative Learning Director, on a Christmas Carol live music experience at Derby Market Hall and Derby Studio: a festive community pre-show for its production of Oliver Twist, combining live performance, musical production and community engagement.",
      "Over six weeks, Seyi Israel recruited, trained and directed an intergenerational mass choir of around 100 men, women and children from diverse ethnicities, nationalities and backgrounds, culminating in a performance of traditional carols and songs from around the world, with a live band, at Derby Market Hall.",
      "The event was publicly listed by Visit Derby as an Intergenerational Concert Choir performance facilitated by Ayo-Oluwa Oluwatade (Seyi Israel).",
    ],
    gallery: [
      { file: "derby-carol-rehearsal.jpg", alt: "Seyi Israel conducting the community choir in rehearsal" },
      { file: "derby-carol-choir.jpg", alt: "Choir members rehearsing with Seyi Israel at the keyboard" },
      { file: "derby-theatre.jpg", alt: "Derby Theatre sign" },
    ],
    objectivesLabel: "Objectives",
    objectives: [
      { title: "Community participation", text: "An inclusive platform for people of different ages, ethnicities and backgrounds to share a creative experience." },
      { title: "Creative development", text: "Structured musical preparation, ensemble development and performance coordination." },
      { title: "Cultural engagement", text: "A public-facing musical event connecting the local community with professional theatre." },
    ] as Item[],
    stepsLabel: "Six weeks, from concept to performance",
    steps: [
      { title: "Concept & planning", text: "Developing the creative concept, defining performance objectives and setting the programme structure." },
      { title: "Recruitment & ensemble", text: "Bringing together around 100 participants into a unified performance ensemble." },
      { title: "Training & rehearsals", text: "Facilitating rehearsals, developing arrangements and coordinating vocal sections." },
      { title: "Creative direction", text: "Artistic leadership, the musical identity of the production and its creative elements." },
      { title: "Performance preparation", text: "Ensemble coordination, performance organisation and final production planning." },
      { title: "Live delivery", text: "The public Christmas performance at Derby Market Hall on 19 December 2025." },
    ] as Item[],
    aboutPartner:
      "Derby Theatre is a producing theatre and registered charity, an Arts Council England National Portfolio Organisation, with a strategic partnership with the University of Derby.",
  },
  dovegate: {
    label: "HMP Dovegate",
    partner: "Seyi Israel Music × HMP Dovegate",
    title: "Professional gospel music performance and live musical engagement",
    facts: [
      { term: "Date", value: "4 August 2024" },
      { term: "Location", value: "HMP Dovegate Prison Chapel, Staffordshire" },
      { term: "In collaboration with", value: "The prison chaplaincy (Serco UK Justice & Immigration)" },
      { term: "Audience", value: "Over 150 inmates" },
    ],
    // TODO: confirm with the client that the chaplain is happy to be named and pictured on the site.
    summary: [
      "On 4 August 2024, Seyi Israel Music delivered a professional gospel music engagement in the chapel at HMP Dovegate, working with Roger Harper-Allen, Church of England Chaplain, under Serco UK Justice & Immigration.",
      "The programme brought live professional music into a custodial setting, using music for positive engagement, encouragement, reflection and creative expression, and adapting the performance to the context, audience and operational requirements of a correctional facility.",
      "It demonstrates our ability to take professional music beyond conventional venues and commercial events, and the potential of music to contribute to positive human interaction.",
    ],
    scope: [
      "Live gospel music performance for more than 150 inmates",
      "Collaboration with the prison chaplaincy",
      "Live music programming suited to the chapel setting",
      "Audience engagement and participation",
      "Creative and artistic delivery within a custodial institution",
    ],
    gallery: [
      { file: "hmp-dovegate-chaplaincy.jpg", alt: "Seyi Israel with the Church of England Chaplain at HMP Dovegate" },
      { file: "hmp-dovegate.jpg", alt: "HMP Dovegate entrance, Staffordshire" },
    ],
  },
  cityVision: {
    label: "Derby City Vision",
    partner: "Seyi Israel Music × Derby City Vision",
    title: "Live music across Derby's event venues and churches",
    facts: [
      { term: "Period", value: "2024–2025" },
      { term: "Led by", value: "Simon Shaw, Derby City Vision" },
      { term: "Where", value: "Multiple event venues and churches in Derby" },
      { term: "Audience", value: "Approximately 1,000 people (cumulative)" },
    ],
    summary: [
      "Seyi Israel Music collaborated with Derby City Vision, led by Simon Shaw, to provide professional music performers across multiple event venues and churches in Derby.",
      "These engagements supported community connection through live music, reaching an estimated cumulative audience of approximately 1,000 people.",
    ],
    gallery: [
      { file: "city-vision-performance.jpg", alt: "Seyi Israel performing with musicians at a Derby City Vision event" },
      { file: "city-vision-logo.jpg", alt: "Derby City Vision logo" },
    ],
    closing:
      "Together, these collaborations reflect Seyi Israel Music Ltd's commitment to artistic excellence, meaningful partnerships and the power of music to inspire audiences across diverse settings.",
  },
  offer: {
    label: "Work With Us",
    title: "Partnership and collaborative production services",
    intro:
      "For theatres, cultural institutions, local authorities, schools and colleges, arts organisations, event promoters and community organisations.",
    items: [
      { title: "Creative Production & Direction", text: "Concept development, artistic leadership, creative programming and performance direction." },
      { title: "Community Arts Project Management", text: "Planning and managing participatory arts projects with individuals, groups and diverse communities." },
      { title: "Mass Choir Development", text: "Recruitment, vocal training, rehearsal management and preparation of large-scale choir productions." },
      { title: "Theatre & Live Performance", text: "Musical pre-show experiences, theatrical collaborations, festive productions and live entertainment." },
      { title: "Music Programme Management", text: "Designing, coordinating and delivering structured musical and creative development programmes." },
      { title: "Event Production & Management", text: "Coordinating performers, schedules, technical requirements and live event delivery." },
      { title: "Cultural & Intergenerational Engagement", text: "Inclusive creative experiences across generations, nationalities and cultural backgrounds." },
    ] as Item[],
    approach:
      "Successful creative partnerships are built on professional planning, shared objectives, artistic integrity and effective delivery. We welcome opportunities to collaborate across the United Kingdom and internationally.",
  },
};
