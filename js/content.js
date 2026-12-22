// ─────────────────────────────────────────────────────────────
//  ✏️  THIS IS THE FILE TO EDIT.
//  Everything people read on the site lives here.
//
//  The site is a design festival on a few small islands. Visitors arrive by
//  ferry and receive a pass with four
//  museum tickets and the programme inside. The optional stand offers leaflets (their
//  "interests", which highlight matching parts). In the museum they take their
//  shoes off, tear a ticket and can listen to the audio guide. Curiosities are
//  facts about Veronika, each with a stamp for the pass. Once they've seen the
//  whole programme, the festival says so. The post office has her contacts.
//
//  Sections below:
//    site          name, tagline, contact
//    places        the buildings on the map
//    studio        the CV, as things lying around a working studio
//    caseStudies   the exhibits in the museum
//    interests     what a visitor can say they came to see, and where the proof is
//    looks         the avatar builder options
//    curiosities   little things around the islands, each with a stamp station
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Veronika Hniličková',
  shortName: 'Veronika',
  tagline: 'Product designer who builds · Experience Lead at Ciklum',
  jobTitle: 'Senior Product Designer & Experience Lead', // for the downloadable contact
  email: 'hnilickova.vh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/veronika-hnilickova/',
  behance: 'https://www.behance.net/veronikahnilickova',
  replyTime: 'I usually reply within a couple of days.',
  // Shown above the contacts at the post office.
  invitation: 'Let’s start a conversation about roles where one person shapes the strategy and builds it too, about forward-deployed and product engineering teams, design leadership or AI. Or just say hi.',
  // The letter that appears in the pass once every stamp is collected.
  letter: `Dear visitor,<br><br>you found every single stamp. That’s the kind of curiosity I like working with. If you’re building something nobody has figured out yet, I’d love to hear about it.<br><br>Veronika`,
};

// ── Places ───────────────────────────────────────────────────
//   kind: stand | museum | drop | chimney | post   (what gets drawn)
//   x, y: where it stands (world is 2000 × 1620; y is the building's front edge)
//   area: small label above the panel title
export const places = [
  {
    id: 'stand',
    area: 'The harbour',
    kind: 'stand',
    x: 1000,
    y: 1385,
    color: '#F04A23',
    title: 'Festival info',
  },
  {
    id: 'museum',
    area: 'Museum island',
    kind: 'museum',
    x: 470,
    y: 900,
    color: '#F7B3A0',
    title: 'Museum',
  },
  {
    id: 'cv',
    area: 'Terrace island',
    kind: 'drop',
    x: 1030,
    y: 520,
    color: '#A9B6EE',
    title: 'Studio',
    // The studio's contents (the CV) are in `studio` below.
  },
  {
    id: 'talks',
    area: 'Smelter island',
    kind: 'chimney',
    x: 1585,
    y: 275,
    color: '#F04A23',
    title: 'Talks & workshops',
    body: `
      <p>An old copper smelter turned art space, and the place where I pass on what I learn.</p>
      <ul class="events">
        <li data-interests="speaking ai accessibility"><span class="tag">Talk</span><strong>Designing for Everyone, Especially the Bots</strong><small>Design Matters Tokyo 2026 · main stage · Nov 2026</small><p>Agent Experience, and why accessibility is the foundation for designing for AI agents.</p></li>
        <li data-interests="facilitation speaking"><span class="tag">Evenings</span><strong>Design community evenings</strong><small>Prague · organiser &amp; host · Aug 2026 – now</small><p>A series of open knowledge-sharing evenings for designers and product people, on topics from the world of product and experience.</p></li>
        <li data-interests="facilitation ai speaking"><span class="tag">Session</span><strong>Agent Experience (AX)</strong><small>UXcamp Europe, Berlin · session host · May 2026</small><p>Veronika led a discussion in which the group drafted a set of AX principles.</p></li>
        <li data-interests="teaching speaking accessibility"><span class="tag">Lectures</span><strong>Digital accessibility · Designer–developer collaboration</strong><small>Prague University of Economics and Business (VŠE) · external lecturer · Mar – May 2025</small><p>Two lessons for students.</p></li>
      </ul>
      <p>Interested in a talk or a workshop for your team?</p>`,
  },
  {
    id: 'bench',
    area: 'Olive island',
    kind: 'bench',
    x: 1690,
    y: 770,
    color: '#1A1A1A',
    title: 'The bench',
    // ✏️ Your approach to design, mindset and focus. Placeholder text for now.
    body: `
      <p class="lede">Sit down for a minute. This is how I think about design.</p>
      <ul class="thoughts">
        <li><strong>Evidence over opinions.</strong> [In your words: research and data before decisions]</li>
        <li><strong>Foundations first.</strong> [In your words: design systems, accessibility, DesignOps]</li>
        <li><strong>Design with people, not for them.</strong> [In your words: facilitation, workshops, the team]</li>
        <li><strong>Where I'm heading.</strong> [In your words: AI, agent experience, leading teams]</li>
      </ul>`,
  },
  {
    id: 'post',
    area: 'Postbox island',
    kind: 'post',
    x: 1200,
    y: 1065,
    color: '#F04A23',
    title: 'Post office',
  },
];

// ── Studio (the CV) ──────────────────────────────────────────
//   A working studio: each part of the CV is something lying around.
//   data-interests highlights a line for visitors who came for that interest.
export const studio = {
  intro: 'Veronika Hniličková is a product designer who started out as a developer. Today she’s a Senior Product Designer and Experience Lead at Ciklum.',
  bio: [
    'She’s at her best before anyone knows what the product should be. She talks to the people who have the problem, works out what’s really going on, sets the direction and stays until it works.',
    'She spent two years building web apps in React before she moved into design, so “and then the developers build it” was never the end of the story for her. Now she prototypes and builds with AI. This festival is one of the things she’s built.',
    'Since July 2026, she’s led Ciklum’s Experience team in Czechia and Slovakia and set its strategy. That same summer, she began hosting evenings for Prague’s design community. She speaks about agent experience and accessibility, most recently on the main stage of Design Matters Tokyo.',
    'Next, she wants to own a problem from the first conversation to the shipped product, at a company that’s building what comes next.'
  ],
  line: {
    title: 'On the line',
    note: 'Where I\'ve been, newest first',
    roles: [
      {
        when: 'Jul 2026 – now',
        role: 'Experience Lead CZ/SK',
        where: 'Ciklum',
        line: 'Leading the Experience service line (design, product management, business analysis, research) in the Czech and Slovak delivery centre, a team of 8.',
        events: true,
        interests: 'leadership teaching',
        points: [
          'She sets the strategy for the Experience team in Czechia and Slovakia, shapes the services it offers and showcases the team’s work.',
          'She leads hiring and onboarding.',
        ],
      },
      {
        when: 'Jan 2022 – now',
        role: 'Senior Product Designer',
        where: 'Ciklum (formerly CN Group)',
        line: 'End-to-end product design with a focus on discovery, research and strategy.',
        interests: 'research experiments ai accessibility facilitation',
        points: [
          'User research, product analysis and usability data analysis to find key friction points and drive data-driven, iterative design.',
          'Interactive and AI-assisted prototypes, validated through user and A/B testing.',
          'Designing accessible products for people and AI agents, with WCAG as a foundation.',
          'Design sprint facilitation to define problems and prototype solutions fast.',
          'Pre-sales design assets and concepts for business development.',
        ],
        projectsTitle: 'Key projects',
        projects: [
          'Enterprise ad-intelligence platform for data tracking and analysis',
          'Digital judicial services for a Middle Eastern government',
          'Public websites and customer portals for bank products (Scandinavian market)',
          'AI-driven platform for reducing errors in big data',
          'Mobile app for a home fall-detection system',
          'A connected device that helps children build good hygiene habits through play',
          'IoT app supporting a personal smart device',
          'Onboarding for a platform used by dental practices',
          'Career page redesign (CN Group)',
        ],
      },
      {
        when: 'Oct 2019 – Dec 2021',
        role: 'React JS Developer',
        where: 'CN Group CZ a.s.',
        line: 'She built responsive web apps in React. She still speaks fluent developer, and these days she ships with AI too.',
      },
      {
        when: 'Jun 2019 – Jun 2020',
        role: 'UX Designer',
        where: 'Monfit health s.r.o.',
        line: 'Designed the UX/UI and information architecture for a mobile health and fitness application within a start-up environment.',
      },
    ],
  },
  jar: {
    title: 'In the jar',
    note: 'Skills and tools',
    groups: [
      { label: 'Core UX & design', tools: ['User experience', 'Interaction design', 'Prototyping', 'Wireframing', 'Information architecture', 'Product research', 'User testing', 'Design thinking'] },
      { label: 'Methodologies', tools: ['Agile project management', 'Design sprint facilitation'] },
      { label: 'Design & prototyping', tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Lightroom'] },
      { label: 'Research & analytics', tools: ['Useberry', 'Maze', 'Microsoft Clarity', 'Google Analytics'] },
      { label: 'Collaboration', tools: ['FigJam', 'Miro', 'Mural', 'Jira', 'Azure DevOps'] },
      { label: 'AI', tools: ['Claude', 'ChatGPT', 'Gemini', 'Lovable', 'Figma AI (incl. Figma Make)'] },
      { label: 'Other media', tools: ['DaVinci Resolve', 'Blender 3D'] },
    ],
  },
  sketchbook: {
    title: 'The team sketchbook',
    note: 'Leadership and teaching',
    items: [
      { text: 'Leading a team of 8 across design, product management, business analysis and research', interests: 'leadership' },
      { text: 'Line-managing senior team members: hiring, growth plans and onboarding new talents', interests: 'leadership teaching' },
      { text: 'Knowledge sharing: public events and company workshops', interests: 'teaching facilitation' },
      { text: 'Lectures at VŠE on digital accessibility and designer–developer collaboration', interests: 'teaching speaking accessibility' },
    ],
  },
  wall: {
    title: 'Framed on the wall',
    note: 'Education',
    items: [
      { when: 'Sep 2021 – Jun 2024', text: 'Digital Design (Master of Arts, MgA.)', where: 'Tomas Bata University in Zlín, Faculty of Multimedia Communications', line: 'Thesis project: Mingly (it\'s in the museum)' },
      { when: 'Feb 2022 – Jun 2022', text: 'Communication Design (Erasmus)', where: 'University of Algarve, Escola Superior de Educação e Comunicação' },
      { when: 'Sep 2018 – Jun 2021', text: 'Web Technologies (Engineer, Ing.)', where: 'Prague University of Economics and Business, Faculty of Informatics and Statistics' },
      { when: 'Sep 2015 – Jun 2019', text: 'Applied Informatics (Bachelor, Bc.)', where: 'Prague University of Economics and Business, Faculty of Informatics and Statistics' },
    ],
  },
  shelf: {
    title: 'On the shelf',
    note: 'Passion projects. My passion for design doesn\'t clock out.',
    items: [
      { when: 'Mar 2023 – Nov 2023', title: 'UX design: TvojeLáska / Mingly', text: 'A complex UX/UI solution for an online dating and community app, primarily for people with physical and mental disabilities.' },
      { when: 'Sep 2020 – May 2021', title: 'UX design: Booxy', text: 'Redesigned the whole UX/UI of a mobile app: competitor analysis, user research, naming the main problems and solving them in an interactive prototype tested with users.' },
      { when: 'Sep 2019 – Feb 2020', title: 'Organising: MULTIFEST student film festival', text: 'Led the organising team of a student film festival for more than 200 spectators. Created its graphics and visual identity and ran its social media.' },
    ],
  },
  board: {
    title: 'Pinned by the door',
    note: 'Languages and certificates',
    languages: [['Czech', 'C2'], ['English', 'C1'], ['Spanish', 'A2']],
    certificates: [
      'Market Acumen, Relationships & Stakeholder Management Program (Ciklum)',
      'Cambridge English First Certificate (B2/C1)',
      'Driving licence, group B',
    ],
  },
};

// ── Case studies (the museum's exhibits) ─────────────────────
//   The card in the museum hall. The full exhibit (text, pictures,
//   outcomes) lives in js/cases.js under the same id.
export const caseStudies = [
  {
    id: 'adintelligence',
    ticket: 'Rethinking an analytics platform for different types of users',
    audio: '', // Optional URL for Veronika’s recording.
    audioScript: '', // Optional matching transcript.
    short: 'Ad data', // on the passport stamp
    title: 'Advertisement data analytics platform',
    year: '2025 – 2026',
    role: 'Senior Product Designer',
    tags: ['Research', 'Design system', 'Product strategy'],
    color: '#F04A23',
    image: 'assets/projects/ai-hero.webp',
    imageAlt: 'A laptop in a pool of light showing the analytics platform\'s search screen',
    oneLiner: 'Moving a powerful but assumption-driven enterprise platform toward research-led product design.',
  },
  {
    id: 'nordic',
    ticket: 'Helping customers manage their mortgages online',
    audio: '', // Optional URL for Veronika’s recording.
    audioScript: '', // Optional matching transcript.
    short: 'Nordic bank', // on the passport stamp
    title: 'Nordic banking system',
    year: '2022 – 2024',
    role: 'Lead UX Designer (sole designer on the project)',
    tags: ['Fintech', 'A/B testing', 'Accessibility'],
    color: '#A9B6EE',
    image: 'assets/projects/nb-hero.webp',
    imageAlt: 'A phone showing the bank\'s mobile site, lying on a round peach table',
    oneLiner: 'From “no web designer” to a bank that designs, tests and decides with users and data.',
  },
  {
    id: 'egov',
    ticket: 'Designing digital court services',
    audio: '', // Optional URL for Veronika’s recording.
    audioScript: '', // Optional matching transcript.
    short: 'eGov', // on the passport stamp
    title: 'Online eGovernmental portal',
    year: '2024 – 2025',
    role: 'Senior UX Designer',
    tags: ['GovTech', 'Service design', 'RTL design system'],
    color: '#F04A23',
    image: 'assets/projects/gov-hero.webp',
    imageAlt: 'Two people in silhouette discussing a service blueprint on a large screen',
    oneLiner: 'Architecting the UX for a national justice system going fully digital.',
  },
  {
    id: 'mingly',
    ticket: 'Making online dating accessible to people with disabilities',
    audio: '', // Optional URL for Veronika’s recording.
    audioScript: '', // Optional matching transcript.
    short: 'Mingly', // on the passport stamp
    title: 'Mingly: inclusive dating app',
    year: '2023',
    role: 'Lead Product Designer & Researcher',
    tags: ['Accessibility', 'Rebrand', 'Non-profit'],
    color: '#A9B6EE',
    image: 'assets/projects/mg-hero.webp',
    imageAlt: 'A hand holding a phone with the Mingly app against a blue perforated wall',
    oneLiner: 'A research-led rebrand and redesign of a dating platform for people with disabilities, open to everyone.',
  },
];

// ── Interests ────────────────────────────────────────────────
//   at: where the proof is (case study ids, or 'cv' / 'talks')
//   TODO marks: evidence Veronika still wants to add
export const interestGroups = ['Craft', 'How I work', 'Industry'];
export const interests = [
  { id: 'research', group: 'Craft', label: 'UX research', at: ['adintelligence', 'mingly', 'nordic'] },
  { id: 'design-system', group: 'Craft', label: 'Design systems', at: ['adintelligence', 'nordic', 'egov', 'mingly'] },
  { id: 'service-design', group: 'Craft', label: 'Service design & journeys', at: ['egov'] },
  { id: 'experiments', group: 'Craft', label: 'Experiments & analytics', at: ['nordic'] },
  { id: 'accessibility', group: 'Craft', label: 'Accessibility', at: ['mingly', 'nordic', 'talks'] },
  { id: 'ai', group: 'How I work', label: 'Working with AI', at: ['talks', 'adintelligence', 'cv'] }, // TODO: a hands-on project example
  { id: 'facilitation', group: 'How I work', label: 'Facilitation', at: ['talks', 'egov', 'nordic', 'cv'] }, // TODO: client workshops
  { id: 'teaching', group: 'How I work', label: 'Teaching', at: ['cv', 'talks'] },
  { id: 'leadership', group: 'How I work', label: 'Leading teams & strategy', at: ['cv', 'adintelligence', 'nordic'] },
  { id: 'speaking', group: 'How I work', label: 'Talks', at: ['talks'] },
  { id: 'fintech', group: 'Industry', label: 'Fintech', at: ['nordic'] },
  { id: 'govtech', group: 'Industry', label: 'GovTech', at: ['egov'] },
  { id: 'data', group: 'Industry', label: 'Data platforms', at: ['adintelligence'] },
];

// ── Avatar builder ───────────────────────────────────────────
export const looks = {
  creature: [
    { id: 'bird', label: 'Bird' },
    { id: 'tanuki', label: 'Tanuki' },
    { id: 'deer', label: 'Deer' },
  ],
  hat: [
    { id: 'beanie', label: 'Beanie' },
    { id: 'straw', label: 'Straw hat' },
    { id: 'bucket', label: 'Bucket hat' },
    { id: 'band', label: 'Headband' },
  ],
  shoes: [
    { id: 'sneakers', label: 'Sneakers' },
    { id: 'geta', label: 'Geta' },
    { id: 'boots', label: 'Rain boots' },
    { id: 'none', label: 'Barefoot' },
  ],
  color: ['#F04A23', '#1F3FD1', '#1A1A1A', '#A9B6EE'],
};

// ── Curiosities ──────────────────────────────────────────────
//   The map and pass share a headline and one or two short paragraphs.
//     motif   the drawing on the rubber stamp: cat | pumpkin | dots | heart
//             | ogre | can | lighthouse | gate | olive | cup
//     fact    the first paragraph. An optional ending carries the last line.
export const curiosities = [
  {
    id: 'bikes', kind: 'bikes', x: 690, y: 960, name: 'Bike rental', action: 'bike',
    rentText: 'Here you go! Ride anywhere, even onto the ferry. Bring it back when you\'re done.',
    returnText: 'Thanks for bringing it back! Come ride again soon.',
  },
  {
    id: 'yellow-pumpkin', kind: 'pumpkin', x: 575, y: 1040, name: 'Dotted pumpkin',
    lines: ['How a street changes'],
    motif: 'dots',
    fact: 'Veronika loves following the way Prague changes. When a street gets a new layout, she’s curious to see where people cross, where they stop to talk and whether anyone stays a while.',
    ending: 'That’s what draws her to urban planning and architecture. It’s UX you can walk through.',
  },
  {
    id: 'brief', kind: 'mobileBrief', x: 290, y: 965, name: 'Moving brief',
    lines: ['The brief has changed. Please admire its new position.', 'It was signed off in the previous position.'],
    motif: 'brief',
    fact: 'Veronika has seen a design brief from both sides. Before she designed products, she built interfaces in React.',
  },
  {
    id: 'heart-hut', kind: 'heartHut', x: 1240, y: 570, name: 'Heartbeat Hut', burst: 'hearts',
    lines: ['One hand free'],
    motif: 'heart',
    fact: 'Imagine getting home with a bag of groceries in one hand and trying to open the door with the other.',
    ending: 'Veronika notices the small pleasure of being able to do that without putting the bag down.',
  },
  {
    id: 'oni', kind: 'oni', x: 900, y: 1098, name: 'Friendly ogre',
    lines: ['The ogre has one small piece of feedback.', 'It has prepared 38 slides.'],
    motif: 'ogre',
    fact: 'Veronika teaches design students at VŠE how to work with developers. She’s worked on both sides.',
  },
  {
    id: 'ogi-cat', kind: 'cat', x: 1300, y: 1080, color: '#F04A23', name: 'Island Cat', burst: 'hearts',
    lines: ['Away from the screen'],
    motif: 'cat',
    fact: 'After a day at the computer, Veronika likes to head outside for a run or a long walk in nature.',
    ending: 'An evening around a board game suits her just as well.',
  },
  {
    id: 'port-cat', kind: 'cat', x: 770, y: 1430, color: '#8A8479', name: 'Port cat', burst: 'hearts',
    lines: ['The harbour master is waiting for lunch.', 'You get a slow blink. That counts as a reference.'],
    motif: 'cat',
    fact: 'This isn’t Veronika’s first festival. She led the team behind MULTIFEST, a student film festival for over 200 people, and designed its look.',
  },
  {
    id: 'vending', kind: 'vending', x: 880, y: 1395, name: 'Vending machine',
    lines: ['Runs on tokens'],
    motif: 'can',
    fact: 'So did this portfolio. Veronika designed and built two versions of it with AI in six months. Both times, she ran out of credits long before she ran out of ideas.',
    ending: 'She kept going. The second version is the island you’re standing on.',
  },
  {
    id: 'lighthouse', kind: 'lighthouse', x: 1130, y: 1352, name: 'Red lighthouse',
    lines: ['Who wants to run a festival?'],
    motif: 'lighthouse',
    fact: 'A student film festival called MULTIFEST needed someone to run it for a semester. Veronika had never done anything like it, so she said yes. She led a team of about five, and more than 200 people came.',
    ending: 'She decided who’d look after what, designed the visuals, worked on sponsorship and kept everyone involved in the loop.',
  },
  {
    id: 'telescope', kind: 'telescope', x: 1760, y: 700, name: 'Coin telescope',
    lines: ['The next island'],
    motif: 'telescope',
    fact: 'Look past the last island. That one isn’t on the map yet. It’s where Veronika is heading: fulfilling work, a challenging project and a great culture.',
    ending: 'If your company is sailing that way, the post office is open. Send her a letter.',
    link: ['post', 'Go to the post office'],
  },
  {
    id: 'torii', kind: 'torii', x: 1530, y: 990, name: 'Seaside Gate',
    lines: ['What stays with her'],
    motif: 'gate',
    fact: 'In Copenhagen, Veronika found herself watching how people got around by bike. In Vietnam, she kept noticing families running businesses together.',
    ending: 'Those glimpses of everyday life are what she remembers about a place.',
  },
  {
    id: 'old-olive', kind: 'bigOlive', x: 1810, y: 880, name: 'Old olive tree',
    lines: ['This olive tree must be ancient.', 'You find a heart-shaped leaf. Lucky!'],
    motif: 'olive',
    fact: 'Before Mingly, Veronika redesigned a mobile app called Booxy. She tested the prototype with users.',
  },
  {
    id: 'tea', kind: 'tea', x: 1590, y: 880, name: 'Tea stall',
    lines: ['Time for tea'],
    motif: 'cup',
    fact: 'Give Veronika a good cup of tea and a few hours to catch up with someone close to her.',
    ending: 'She likes to take the conversation outside and go for a walk.',
    rainyEnding: 'Even in the rain, she’d happily take her tea along for a walk.',
  },
];
