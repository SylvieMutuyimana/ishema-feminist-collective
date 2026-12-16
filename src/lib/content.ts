
export const images = { hero1: 0, portrait: 1, community: 2, joy: 3, mentor: 4 };
const { hero1, portrait, community, joy, mentor } = images;

export type Tone = "purple" | "coral" | "blue" | "gold" | "orange" | "navy";

export const toneBg: Record<Tone, string> = {
  purple: "bg-purple text-cream",
  coral: "bg-coral text-cream",
  blue: "bg-blue text-cream",
  gold: "bg-gold text-navy",
  orange: "bg-orange text-cream",
  navy: "bg-navy text-cream",
};

export const focusAreas = [
  {
    slug: "capacity-building",
    n: "01",
    title: "Capacity Building",
    short: "Strengthening skills, structures and leadership so the movement can grow on its own terms.",
    tone: "purple" as Tone,
    image: mentor,
    why: "A movement is only as strong as the people and structures holding it. Building collective capacity means LBQGNC people lead the change they need.",
    approach: ["Collaborative, peer-led learning", "Structural development of the collective", "Shared leadership and accountability"],
    activities: ["Leadership development", "Organisational strengthening", "Skills-sharing sessions"],
  },
  {
    slug: "safe-spaces",
    n: "02",
    title: "Safe Spaces",
    short: "Creating protected, affirming spaces where people can rest, gather and simply be.",
    tone: "coral" as Tone,
    image: community,
    why: "Belonging should never be a privilege. Safe, confidential spaces are the ground on which care, solidarity and joy can grow.",
    approach: ["Community-defined safety", "Confidentiality and care first", "Rooted in local culture"],
    activities: ["Safe physical spaces", "Safe virtual spaces", "Peer support and community"],
  },
  {
    slug: "health-wellbeing",
    n: "03",
    title: "Health & Well-being",
    short: "Advancing SRHR and responding to IPV and GBV with care, dignity and access.",
    tone: "blue" as Tone,
    image: portrait,
    why: "LBQGNC people face gaps in healthcare accessibility. Well-being — physical, sexual, reproductive and mental — is a right, not a luxury.",
    approach: ["Sexual & reproductive health and rights (SRHR)", "Responses to IPV and GBV", "Mental and emotional well-being"],
    activities: ["Health information and referrals", "Well-being conversations", "Awareness and advocacy"],
  },
  {
    slug: "mentorship-youth",
    n: "04",
    title: "Mentorship & Youth",
    short: "Connecting generations so wisdom is shared and futures are shaped together.",
    tone: "gold" as Tone,
    image: mentor,
    why: "Cross-generational knowledge exchange keeps our histories alive and equips young people to lead with confidence.",
    approach: ["Intergenerational learning", "Mentor–mentee relationships", "Youth leadership"],
    activities: ["Mentorship pairings", "Youth programs", "Story and knowledge exchanges"],
  },
  {
    slug: "advocacy-visibility",
    n: "05",
    title: "Advocacy & Visibility",
    short: "Documenting our realities and amplifying our voices toward justice.",
    tone: "orange" as Tone,
    image: hero1,
    why: "What is not documented is easily erased. Advocacy and visibility address gaps in representation and push for rights to be recognised.",
    approach: ["Documentation of lived experience", "Rights-based advocacy", "Safety-conscious visibility"],
    activities: ["Documentation and research", "Advocacy engagements", "Storytelling and media"],
  },
  {
    slug: "economic-justice",
    n: "06",
    title: "Economic Justice",
    short: "Opening paths to equitable resources, livelihoods and opportunity.",
    tone: "navy" as Tone,
    image: joy,
    why: "Exclusion is also economic. Equitable access to resources and opportunity lets people build lives of dignity and independence.",
    approach: ["Equitable access to resources", "Economic empowerment", "Collective solutions"],
    activities: ["Entrepreneurship support", "Financial education", "Access to resources"],
  },
];

export const categories = ["Collective Updates", "Advocacy", "Community Reflections", "Health and Well-being", "Learning", "Events"];

export const regions = ["Kigali", "Northern", "Western", "Southern", "Eastern"];
