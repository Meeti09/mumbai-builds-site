/**
 * Every piece of Mumbai Builds copy lives here so the section components stay
 * presentational. Swap values in this file, not in the components.
 */

/* ------------------------------------------------ registration (CONFIGURE) */

/**
 * ⚠️ CONFIGURATION PLACEHOLDER — REGISTRATION URL NOT SET YET.
 *
 * This repository does not contain a Devfolio / Unstop (or any other)
 * registration link. Paste the live registration URL here — for example
 * "https://mumbai-builds.devfolio.co" or "https://unstop.com/..." — and every
 * "Register Now" CTA (hero + navbar) picks it up automatically. While this is
 * an empty string the CTAs fall back to the in-page `#register` anchor, which
 * is a no-op, exactly as before.
 */
export const REGISTRATION_URL = "";

/** Resolved target for every "Register Now" CTA. */
export const registerHref = REGISTRATION_URL || "#register";

/** True once a real (off-site) registration platform has been configured. */
export const isExternalRegistration = /^https?:\/\//.test(registerHref);

/* ------------------------------------------------------------ event facts */

/** Single source of truth for the headline prize figure. */
export const PRIZE_POOL = "₹50,000 to ₹1,00,000";

/**
 * Entry fee — single source of truth.
 *
 * Round 1 is free. Round 2 carries a fee for the teams that get shortlisted,
 * and ⚠️ THE AMOUNT HAS NOT BEEN DECIDED YET. Nothing on the site may state a
 * Round 2 figure until one is supplied; every fee string below is deliberately
 * qualified so no generic "Entry Fee: Free" can be read as covering Round 2.
 */
export const ENTRY_FEE = {
  round1: "Free",
  round2: "Applicable for selected teams",
  round2Note:
    "Teams selected for Round 2 will be charged an entry fee. The amount is yet to be announced.",
};

export const site = {
  name: "Mumbai Builds",
  tagline: "Build What Matters",
  description:
    "A Mumbai-wide student innovation platform connecting promising builders with industry, technology, mentors, and real-world problems.",
  registerHref,
  briefHref: "#tracks",
  year: 2026,
};

export const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Timeline", href: "#timeline" },
  { label: "Tracks", href: "#tracks" },
  { label: "Finale", href: "#finale" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Organizers", href: "#organizers" },
  { label: "FAQ", href: "#faq" },
  { label: "Community", href: "#community" },
];

/* ------------------------------------------------------------------ hero */

export const hero = {
  titleTop: "Mumbai Builds",
  titleBottom: "Build What Matters",
  blurb: site.description,
  primaryCta: { label: "Register Now", href: site.registerHref },
  secondaryCta: { label: "Round 1 Brief", href: site.briefHref },
  note: "Note: problem statements drop the previous night, kicking off a 36-hour hybrid hackathon featuring an intensive 8-hour offline hackathon in Mumbai. Round 1 is free to enter.",
};

/* ------------------------------------------- 36-hour format (above fold) */

/**
 * Rendered by `FormatHighlight` immediately under the hero so the structure is
 * one of the first things a participant reads.
 *
 * ⚠️ The 36 hours are the OVERALL HYBRID challenge; the 8-hour offline
 * hackathon is the in-person block *inside* that window. Never phrase this as
 * a "36-hour offline hackathon".
 */
export const hackathonFormat = {
  id: "format",
  eyebrow: "Read this first",
  heading: "36-Hour Hybrid Hackathon",
  blurb:
    "Thirty-six hours is the overall hybrid challenge. Inside that window sits one intensive 8-hour offline hackathon in Mumbai — the rest of the time you build wherever you are.",
  flowLabel: "The 36 hours are structured as follows",
  flow: [
    {
      step: "01",
      title: "Previous Night",
      body: "Problem statements (PS) are released online.",
    },
    {
      step: "02",
      title: "PS Released",
      body: "Participants begin working on their solutions straight away.",
    },
    {
      step: "03",
      title: "36-Hour Hybrid Challenge",
      body: "The full sprint window — build remotely, iterate, and keep shipping.",
      emphasis: true,
    },
    {
      step: "04",
      title: "8-Hour Offline Hackathon",
      body: "The intensive in-person block in Mumbai that closes out the sprint.",
      emphasis: true,
    },
  ],
  clarifier:
    "This is not a 36-hour offline hackathon. 36 hours = the overall hybrid challenge · 8 hours = the offline hackathon component inside it.",
  fee: {
    label: "Entry Fee",
    rounds: [
      { tag: "Round 1", value: ENTRY_FEE.round1 },
      { tag: "Round 2", value: ENTRY_FEE.round2 },
    ],
    note: ENTRY_FEE.round2Note,
  },
};

export const heroCode = `import { Problem, Team } from "@mumbaibuilds/core";

const team = new Team({ size: 4, city: "Mumbai" });

const result = await team.build({
  track: "AI, Emerging Tech & Digital Innovation",
  round: 2,
  hours: 36
});

console.log(result.ship());`;

/* -------------------------------------------------------------- overview */

export const overview = {
  eyebrow: "A stronger Mumbai, together",
  headingTop: "Mumbai Builds",
  headingMiddle: "in collaboration with",
  headingBottom: "Industry, Campuses & Mentors",
  blurb:
    "Mumbai Builds brings colleges, working engineers, and partner technology teams into one room so student builders ship against problems that people actually have.",
  landmarks: [
    { label: "Mumbai", src: "/art/landmark-mumbai.svg", alt: "Abstract Mumbai skyline artwork" },
    { label: "MMR Region", src: "/art/landmark-region.svg", alt: "Abstract regional skyline artwork" },
  ],
};

/* ------------------------------------------------------- insight panels */

/**
 * `valueClass` overrides the default stat-number type scale — used where a
 * value is long (e.g. the prize-pool range) and would otherwise overflow.
 */
export type StatCard = { value: string; label: string; valueClass?: string };
export type SplitCard = { title: string; body: string; pill: string; tone: "blue" | "cyan" };

export const eligibilityPanel = {
  id: "eligibility",
  badge: "Who Can Build",
  heading: "Eligibility",
  blurb:
    "Mumbai Builds is open to undergraduate students across the region. Bring a team, bring a laptop, and bring something you actually want to fix. Round 1 is free to enter; teams selected for Round 2 are charged an entry fee, announced with the shortlist.",
  cta: { label: "Read the rulebook", href: "#faq" },
  art: { src: "/art/assets/eligibility.png", alt: "Neon graduation cap representing student eligibility" },
  artWidthClass: "max-w-[320px] sm:max-w-[400px] md:max-w-[440px]",
  stats: [
    { value: "UG", label: "Students Only" },
    { value: "4", label: "Team Size" },
    { value: "2", label: "Rounds" },
    // Round-1-only on purpose: Round 2 carries a fee whose amount is still TBD,
    // so an unqualified "Entry Fee: Free" would be wrong here.
    {
      value: ENTRY_FEE.round1,
      label: "Round 1 Entry Fee",
      valueClass: "text-2xl sm:text-3xl md:text-4xl leading-tight",
    },
  ] satisfies StatCard[],
  cards: [
    {
      title: "Inter-College Teams",
      body: "Teams may mix students from different colleges. Find the right four people, not the four people who happen to sit near you.",
      pill: "Inter-college allowed",
      tone: "blue" as const,
      art: "/art/assets/inter-college-teams.webp",
    },
    {
      title: "Where You Study",
      body: "Open to undergraduate students enrolled in Mumbai, Thane, Palghar and Raigad. One valid college ID per participant at check-in.",
      pill: "Mumbai · Thane · Palghar · Raigad",
      tone: "cyan" as const,
      art: "/art/assets/where-you-study.webp",
    },
  ],
};

export const prizePanel = {
  id: "prizes",
  badge: "Recognition",
  heading: "Prize Pool",
  blurb:
    "Build what matters, make an impact, and get recognized for it. Compete for exciting rewards while putting your solution in front of mentors, industry experts, and potential partners.",
  cta: { label: "See the tracks", href: "#tracks" },
  art: {
    src: "/art/prize-emblem.svg",
    alt: "Neon trophy emblem for the Mumbai Builds prize pool",
  },
  artWidthClass: "max-w-[250px] sm:max-w-[300px] md:max-w-[340px] lg:max-w-[380px]",
  stats: [
    {
      value: PRIZE_POOL,
      label: "Total Prize Pool",
      valueClass: "text-xl sm:text-2xl md:text-[1.75rem] leading-tight",
    },
    { value: "TBD", label: "1st Place" },
    { value: "TBD", label: "2nd Place" },
    { value: "TBD", label: "3rd Place" },
  ] satisfies StatCard[],
  cards: [
    {
      title: "Beyond the Cash",
      body: "Finalists get mentor feedback on record, an introduction to the partner network, and a project worth putting at the top of a résumé.",
      pill: "Mentorship & introductions",
      tone: "blue" as const,
      art: "/art/assets/beyond-the-cash.webp",
    },
    {
      title: "On the Record",
      body: "Winning teams and standout projects are featured across Mumbai Builds channels and shared with partner engineering teams.",
      pill: "Featured across our channels",
      tone: "cyan" as const,
      art: "/art/assets/on-the-record.webp",
    },
  ],
};

/* -------------------------------------------------------------- timeline */

export const timeline = {
  heading: "Mumbai Builds Express",
  subheading: "Your journey from problem statement to prototype",
  stops: [
    {
      title: "Registration Opens",
      date: "10 October 2026",
      description: "Form your team & register",
      stationMarathi: "नोंदणी सुरू",
      station: "Registrations Open",
    },
    {
      title: "Round 1 Problem Statements",
      date: "11 October 2026",
      description: "Statements go live online",
      stationMarathi: "समस्या विधाने जाहीर",
      station: "Problem Statements Live",
    },
    {
      title: "Registration Deadline",
      date: "12 January 2027",
      description: "Registrations & Round 1 submissions close",
      stationMarathi: "नोंदणीची अंतिम मुदत",
      station: "Registration Deadline",
    },
    {
      title: "Final Problem Statement Release",
      date: "6 February 2027",
      description: "Released the night before — the 36-hour hybrid sprint begins",
      stationMarathi: "अंतिम समस्या विधान",
      station: "Final Statement",
    },
    {
      title: "Grand Finale",
      date: "7 February 2027",
      time: "8:00 AM – 6:00 PM",
      description: "8-hour offline hackathon closes the 36-hour hybrid sprint",
      stationMarathi: "भव्य अंतिम फेरी, मुंबई",
      station: "Grand Finale, Mumbai",
    },
  ],
};

/* ---------------------------------------------------------------- tracks */

export const tracks = {
  heading: "Tracks",
  items: [
    {
      index: "01",
      tab: "AI, Emerging Tech & Digital Innovation",
      title: "AI, Emerging Tech & Digital Innovation",
      badge: "All Levels",
      body: "Applied artificial intelligence, generative AI and machine learning, intelligent systems and automation, and the emerging stack built around them. Design agents, copilots, computer-vision pipelines, data-driven platforms or any digital product where the technology carries real weight. Submissions are assessed on engineering rigour, scalability and measurable impact on a real-world problem — a working system, not a demo reel.",
      art: "/art/track-urban.svg",
      accent: "56,189,248",
    },
    {
      index: "02",
      tab: "Tech for Good & Social Impact",
      title: "Tech for Good & Social Impact",
      badge: "All Levels",
      body: "Accessibility, sustainability, public health, education and inclusive technology for communities that software usually skips. Solve a real social problem for real people — judged on who it helps, not on how novel the stack is.",
      art: "/art/track-good.svg",
      accent: "52,211,153",
    },
    {
      index: "03",
      tab: "Sponsor Track",
      title: "Sponsor Track: a live brief from a partner team",
      badge: "Partner Brief",
      body: "A scoped problem contributed by a partner engineering team, shipped with their APIs and their mentors in the room. Teams here compete on equal footing and stay eligible for every main prize.",
      art: "/art/track-sponsor.svg",
      accent: "251,191,36",
    },
  ],
};

export const format = {
  heading: "Competition Format",
  eyebrow: "Two Rounds",
  intro:
    "Mumbai Builds runs in two rounds. Round 1 filters on thinking and is free to enter; Round 2 filters on shipping and carries an entry fee for the teams that are selected.",
  /** Format banner — the 8-hour offline block is the headline detail. */
  spotlight: {
    label: "8-Hour Offline Hackathon",
    title: "36-Hour Hybrid Hackathon",
    steps: [
      "Problem statements released the previous night",
      "Participants start working on their solutions",
      "36-hour hybrid challenge runs",
      "8-hour offline hackathon in Mumbai",
    ],
    note: "The 36 hours are the overall hybrid challenge. The 8-hour offline hackathon is the in-person block inside it — this is not a 36-hour offline hackathon.",
  },
  rounds: [
    {
      tag: "Round 1",
      title: "Online Qualification",
      body: "Pick a problem statement, submit your approach and a working proof of concept entirely online. No travel and no entry fee — just a clear plan and evidence you can build it.",
      accent: "green" as const,
      icon: "01",
      fee: `Entry Fee: ${ENTRY_FEE.round1}`,
    },
    {
      tag: "Round 2",
      title: "36-Hour Hybrid Hackathon",
      body: "Problem statements drop the previous night, kicking off a 36-hour hybrid challenge featuring an intensive 8-hour offline hackathon. Shortlisted teams work through the hybrid window and finish in person at the Grand Finale in Mumbai.",
      accent: "blue" as const,
      icon: "02",
      badge: "8-Hour Offline Hackathon",
      fee: `Entry Fee: ${ENTRY_FEE.round2}`,
    },
  ],
  highlight: {
    title: `One Grand Finale — ${PRIZE_POOL} on the table`,
    body: "The sprint closes with live presentations and evaluation on 7 February 2027.",
    footnote: `(Round 1 is fully online and free — only finalists travel. ${ENTRY_FEE.round2Note})`,
  },
  cta: { label: "View Round 1 Brief", href: site.briefHref },
  note: "Tracks: AI, Emerging Tech & Digital Innovation · Tech for Good & Social Impact · Sponsor Track — full statements publish 11 October 2026.",
};

/* ---------------------------------------------------------------- finale */

export const finale = {
  heading: "Grand Finale",
  eyebrow: "Sunday, 7 February 2027",
  window: "8:00 AM – 6:00 PM",
  intro:
    "One room, an intensive 8-hour offline hackathon, and a working build at the end of it. Here is how the day runs.",
  schedule: [
    { time: "8:00 AM", title: "Check-in", body: "ID verification, team confirmation, table allotment." },
    { time: "9:30 AM", title: "Sponsor Session", body: "Partner teams walk through their APIs, credits and constraints." },
    { time: "10:30 AM", title: "Building", body: "Heads down. Mentors circulate through the floor all day." },
    { time: "1:30 PM", title: "Lunch", body: "Served on the floor so momentum survives the break." },
    { time: "3:30 PM", title: "Presentation & Evaluation", body: "Live demos to the jury, followed by questions." },
    { time: "5:30 PM", title: "Results", body: "Winners announced and prizes awarded on stage." },
  ],
};

/* ----------------------------------------------------------------- value */

export const value = {
  badge: "Why It's Worth Your Weekend",
  heading: "What You Take Away",
  blurb:
    "Mumbai Builds is built around five things that outlast the scoreboard.",
  items: [
    {
      title: "Real-World Problem Solving",
      body: "Statements come from people with the problem, not from a template. You ship against real constraints.",
    },
    {
      title: "Industry Mentorship",
      body: "Working engineers and product people on the floor all day, reviewing your architecture while you can still change it.",
    },
    {
      title: "Sponsor Technologies",
      body: "Hands-on access to partner platforms, APIs and credits, with the teams who built them in the room.",
    },
    {
      title: "Networking",
      body: "Inter-college teams, mentors and partner engineers in one place — the introductions tend to outlast the prize.",
    },
    {
      title: "Recognition",
      body: "Finalists and winners featured across Mumbai Builds channels and shared with the partner network.",
    },
  ],
};

/* -------------------------------------------------------------- partners */

export const partners = {
  badge: "2027 Edition",
  heading: "Partners",
  blurb:
    "Mumbai Builds is onboarding knowledge, academic, venue and platform partners for the 2027 edition. If your team wants a brief in front of the region's student builders, the slots below are open.",
  groups: [
    { title: "Knowledge Partner", count: 1 },
    { title: "Academic Partners", count: 2 },
    { title: "Venue Partner", count: 1 },
    { title: "Platform Partners", count: 3 },
    { title: "Community Partners", count: 4 },
  ],
};

/* ------------------------------------------------------- mentors & jury */

export const mentors = {
  heading: "Meet Our Mentors",
  blurb: "Industry practitioners on the floor, guiding student builders through the sprint",
  role: "Mentor",
  people: [
    { name: "Applied AI / ML", detail: "To be announced" },
    { name: "Generative AI", detail: "To be announced" },
    { name: "Automation & Intelligent Systems", detail: "To be announced" },
    { name: "Accessibility", detail: "To be announced" },
    { name: "Backend & Infrastructure", detail: "To be announced" },
    { name: "Product Design", detail: "To be announced" },
    { name: "Data Engineering", detail: "To be announced" },
    { name: "Security", detail: "To be announced" },
  ],
};

export const jury = {
  heading: "Meet Our Jury",
  blurb: "Evaluating what teams actually shipped across the 36-hour hybrid sprint",
  role: "Jury",
  people: [
    { name: "Product & Design", detail: "To be announced" },
    { name: "AI / ML", detail: "To be announced" },
    { name: "Emerging Tech", detail: "To be announced" },
    { name: "Social Impact", detail: "To be announced" },
  ],
};

/* -------------------------------------------------------------- sponsors */

export const sponsors = {
  badge: "Exclusive Opportunity",
  heading: "Call for Sponsors",
  blurbParts: [
    "Put your platform in front of the region's undergraduate builders and gain ",
    "direct student reach",
    ", ",
    "early talent access",
    ", and ",
    "campus-scale impact",
    ".",
  ],
  why: {
    title: "Why Sponsor?",
    body: "Mumbai Builds concentrates the most motivated undergraduate builders across Mumbai, Thane and Raigad into one weekend. Sponsoring puts your brand at the ",
    emphasis: "centre of how they learn to ship",
    tail: ".",
  },
  ctas: [
    { label: "Become a Sponsor", href: "mailto:gandhipiyush07@gmail.com?subject=Mumbai%20Builds%20Sponsorship", primary: true },
    { label: "Download Deck", href: "#sponsors", primary: false },
  ],
  /** Sponsorship desk — the only two numbers published on the site. */
  contactsTitle: "Talk to the sponsorship desk",
  contacts: [
    { name: "Ashish Bansode", phone: "9969887121" },
    { name: "Piyush Gandhi", phone: "9423194031" },
  ],
  cards: [
    { title: "Student Reach", body: "Engage undergraduate builders across Mumbai, Thane and Raigad." },
    { title: "Brand Visibility", body: "Prominent exposure across the event, our channels and partner campuses." },
    { title: "Talent Pipeline", body: "Watch candidates build under pressure before anyone interviews them." },
    { title: "Sponsor Track", body: "Put a live brief and your own APIs directly into the competition." },
  ],
};

/* --------------------------------------------------------------- journey */

export const journey = {
  heading: "Our Journey",
  blurb: "Concept visuals for the 2027 edition — the real gallery fills in after the finale",
  tiles: Array.from({ length: 12 }, (_, i) => ({
    src: `/art/gallery-${String(i + 1).padStart(2, "0")}.svg`,
    alt: `Mumbai Builds concept visual ${i + 1}`,
  })),
};

/* ------------------------------------------------------------ organizers */

export type Person = {
  name: string;
  role: string;
  affiliation?: string;
  bio?: string;
  email?: string;
  instagram?: string;
  linkedin?: string;
  x?: string;
  art: string;
};

/**
 * Mumbai Builds Core — rendered as a 3-across grid, so the order below is the
 * on-screen arrangement:
 *   Ashish  | Piyush  | Anuj
 *   Meeti   | Tanishq | Surabhi
 * Phone numbers are deliberately absent here; the only numbers published on
 * the site are the two sponsorship contacts and the footer organiser desk.
 */
export const organizers: { heading: string; groups: { title: string; people: Person[] }[] } = {
  heading: "ORGANIZERS",
  groups: [
    {
      title: "Mumbai Builds Core",
      people: [
        {
          name: "Ashish Bansode",
          role: "Organizer",
          email: "ashishrsb@gmail.com",
          art: "/art/avatar-02.svg",
        },
        {
          name: "Piyush Gandhi",
          role: "Organizer",
          email: "gandhipiyush07@gmail.com",
          art: "/art/avatar-01.svg",
        },
        {
          name: "Anuj Desai",
          role: "Organizer",
          email: "Anuj.desai986@gmail.com",
          art: "/art/avatar-05.svg",
        },
        {
          name: "Meeti Doshi",
          role: "Organizer",
          email: "meetidoshi09@gmail.com",
          art: "/art/avatar-03.svg",
        },
        {
          name: "Tanishq Deshpande",
          role: "Organizer",
          email: "tanishqdeshpande123@gmail.com",
          art: "/art/avatar-04.svg",
        },
        {
          // ⚠️ EMAIL NOT SUPPLIED YET — every other core organiser carries an
          // `email` and the card renders a contact chip for it automatically.
          // Add `email: "<surabhi's address>"` here once it is provided; do not
          // guess one.
          name: "Surabhi Chaubal",
          role: "Organizer",
          art: "/art/avatar-06.svg",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------- faq */

export const faqs = [
  {
    question: "What is Mumbai Builds?",
    answer:
      "Mumbai Builds is a Mumbai-wide student innovation platform that connects promising builders with industry, technology, mentors, and real-world problems. It runs as a two-round hackathon: an online qualification round, then a 36-hour hybrid hackathon — problem statements drop the previous night, and the sprint features an intensive 8-hour offline hackathon that concludes at the Grand Finale in Mumbai.",
  },
  {
    question: "Who can participate?",
    answer:
      "Undergraduate students enrolled in Mumbai, Thane, Palghar or Raigad. Please carry a valid college ID and a government photo ID for verification at check-in.",
  },
  {
    question: "What is the team size and can I participate solo?",
    answer:
      "Teams must have 4 members. Solo participation or teams with fewer than 4 members are not accepted — Mumbai Builds is deliberately a team event. Inter-college teams are allowed and encouraged.",
  },
  {
    question: "Is there a registration fee?",
    answer: `Round 1 — Entry Fee: ${ENTRY_FEE.round1}. Registering and competing in the online qualification round costs nothing, but registration is mandatory for every participant. Round 2 — Entry Fee: ${ENTRY_FEE.round2}. ${ENTRY_FEE.round2Note}`,
  },
  {
    question: "What is the event timeline?",
    answer:
      "Registration opens 10 October 2026 and Round 1 problem statements go live 11 October 2026. Registrations and Round 1 submissions close 12 January 2027, the final problem statement releases 6 February 2027, and the Grand Finale is 7 February 2027.",
  },
  {
    question: "What is the competition format?",
    answer:
      `Round 1 is an online qualification round — you pick a problem statement and submit your approach and proof of concept remotely, with no entry fee. Round 2 is a 36-hour hybrid hackathon for shortlisted teams: problem statements are released the previous night, teams work through the hybrid window, and the sprint includes an intensive 8-hour offline hackathon that concludes in person at the Grand Finale. ${ENTRY_FEE.round2Note}`,
  },
  {
    question: "How long is the hackathon, and how much of it is offline?",
    answer:
      "The challenge runs for 36 hours overall and is hybrid, not offline. Problem statements are released online the previous night, teams start building straight away, and an intensive 8-hour offline hackathon in Mumbai forms the in-person component inside that 36-hour window. The 36 hours are the full hybrid challenge — only the 8-hour block is on site.",
  },
  {
    question: "What tracks can I build for?",
    answer:
      "There are three tracks: AI, Emerging Tech & Digital Innovation; Tech for Good & Social Impact; and the Sponsor Track, which is a live brief contributed by a partner engineering team. Sponsor Track teams remain fully eligible for all main prizes.",
  },
  {
    question: "What are the prizes and recognition?",
    answer:
      `The prize pool is ${PRIZE_POOL}. The 1st, 2nd and 3rd place splits are TBD and will be announced closer to the event. Winners and standout projects are also featured across Mumbai Builds channels and shared with the partner network.`,
  },
  {
    question: "What are the key takeaways for participants?",
    answer:
      "Real-world problem solving, mentorship from working engineers, hands-on access to sponsor technologies, networking across colleges and partner teams, and recognition for what you shipped.",
  },
  {
    question: "What should I bring to the Grand Finale?",
    answer:
      "A laptop is compulsory — bring your own device fully charged, plus your charger and any hardware you need. Carry your college ID and government ID. The organisers are not responsible for lost belongings.",
  },
  {
    question: "How does team registration work?",
    answer:
      "One member registers on behalf of the whole team and fills in every teammate's details in the form. Do not register individually if you are part of a team; one entry covers all 4 members.",
  },
  {
    question: "Where is the Grand Finale and how are teams selected for it?",
    answer:
      "The Grand Finale runs 8:00 AM to 6:00 PM on Sunday, 7 February 2027 at a venue in Mumbai announced closer to the date. Finalists are shortlisted purely on their Round 1 online submissions.",
  },
  {
    question: "Can my team have members from different colleges?",
    answer:
      "Yes. Inter-college teams are allowed and encouraged — every member simply needs to be an undergraduate student with a valid college ID. Register once as a team of 4, whichever colleges you come from.",
  },
  {
    question: "Is travel or accommodation covered?",
    answer:
      "Travel and accommodation are not reimbursed. Round 1 is fully online and free to enter, so only finalists need to travel. Lunch is provided on the day of the Grand Finale.",
  },
];

/* -------------------------------------------------------------- community */

export const community = {
  heading: "Join Our Community",
  logo: {
    src: "/art/assets/mumbai_builds_logo.png",
    alt: "Mumbai Builds",
  },
  blurb:
    "Connect with student builders, mentors and organisers from across Mumbai, Thane and Raigad. Get problem-statement drops, teammate hunts, workshop invites and event updates first.",
  ctas: [
    { label: "Join the Builders Group", href: "#community" },
    { label: "Follow Mumbai Builds", href: "#community" },
  ],
};

/* ----------------------------------------------------------------- footer */

export const footer = {
  columns: [
    {
      title: "Mumbai Builds",
      blurb: "A student innovation platform for the region's builders",
      links: [
        [
          { label: "Overview", href: "#overview" },
          { label: "Instagram", href: "#community" },
          { label: "LinkedIn", href: "#community" },
        ],
        [
          { label: "Twitter/X", href: "#community" },
          { label: "YouTube", href: "#community" },
          { label: "Builders Group", href: "#community" },
        ],
      ],
    },
    {
      title: "Reach the Organisers",
      blurb: "Questions, partnerships and press",
      /**
       * The two columns are read as name → number pairs by row, so an entry
       * added to one column needs its counterpart at the same index in the
       * other. This desk is separate from the Mumbai Builds Core grid above —
       * being listed here does not imply anything about the other sections.
       */
      links: [
        [
          { label: "Piyush Gandhi", href: "mailto:gandhipiyush07@gmail.com" },
          { label: "Ashish Bansode", href: "mailto:ashishrsb@gmail.com" },
          { label: "Tanishq Deshpande", href: "mailto:tanishqdeshpande123@gmail.com" },
          { label: "Meeti Doshi", href: "mailto:meetidoshi09@gmail.com" },
        ],
        [
          { label: "+91 9423194031", href: "tel:+919423194031" },
          { label: "+91 9969887121", href: "tel:+919969887121" },
          { label: "+91 8104626783", href: "tel:+918104626783" },
          { label: "+91 9136770139", href: "tel:+919136770139" },
        ],
      ],
    },
  ],
  copyright: "© 2026 Mumbai Builds. All Rights Reserved.",
};
