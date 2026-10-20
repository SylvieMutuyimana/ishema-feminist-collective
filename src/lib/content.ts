import hero1 from "@/assets/hero-1.jpg";
import portrait from "@/assets/portrait-2.jpg";
import community from "@/assets/community.jpg";
import mentor from "@/assets/mentor.jpg";
import joy from "@/assets/joy.jpg";

export const images = { hero1, portrait, community, mentor, joy };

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
    activities: ["Community gatherings", "Peer support circles", "Spaces for rest and joy"],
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
    activities: ["Skills and livelihoods", "Information on opportunities", "Economic empowerment initiatives"],
  },
];

export const categories = ["Collective Updates", "Advocacy", "Community Reflections", "Health and Well-being", "Learning", "Events"];

export const stories = [
  { slug: "rooted-and-rising", title: "Rooted and rising: notes on building a feminist home", category: "Community Reflections", date: "Sample · Oct 2026", image: hero1, excerpt: "What does it mean to build the kind of space we deserve? A reflection on care, joy and staying together." },
  { slug: "wisdom-across-generations", title: "Wisdom across generations", category: "Learning", date: "Sample · Sep 2026", image: mentor, excerpt: "On mentorship, memory and the stories elders carry for those coming next." },
  { slug: "on-visibility-and-safety", title: "On visibility — and on safety", category: "Advocacy", date: "Sample · Aug 2026", image: portrait, excerpt: "Being seen is power. Being safe is a right. Holding both at once." },
  { slug: "joy-as-resistance", title: "Joy is a practice of resistance", category: "Health and Well-being", date: "Sample · Jul 2026", image: joy, excerpt: "Why rest, dance and celebration belong at the heart of the movement." },
  { slug: "gathering-on-the-hills", title: "Gathering on the hills", category: "Collective Updates", date: "Sample · Jun 2026", image: community, excerpt: "A season of community gatherings across five regions of Rwanda." },
  { slug: "learning-circle", title: "What a learning circle teaches", category: "Events", date: "Sample · May 2026", image: mentor, excerpt: "Notes from a peer learning session on collective leadership." },
];

export const resources = [
  { title: "Collective care toolkit", type: "Toolkits", size: "PDF · Demo", tone: "coral" as Tone },
  { title: "Understanding SRHR", type: "Guides", size: "PDF · Demo", tone: "blue" as Tone },
  { title: "Annual reflections report", type: "Reports", size: "PDF · Demo", tone: "purple" as Tone },
  { title: "Digital safety basics", type: "Learning Materials", size: "PDF · Demo", tone: "gold" as Tone },
  { title: "Documenting our stories", type: "Publications", size: "PDF · Demo", tone: "orange" as Tone },
  { title: "Mentorship handbook", type: "Guides", size: "PDF · Demo", tone: "navy" as Tone },
];

export const events = [
  { day: "14", month: "Nov", title: "Community Circle", kind: "Gathering", status: "upcoming", tone: "coral" as Tone },
  { day: "02", month: "Dec", title: "Intergenerational Story Night", kind: "Learning", status: "upcoming", tone: "purple" as Tone },
  { day: "18", month: "Jan", title: "Well-being Workshop", kind: "Health", status: "upcoming", tone: "blue" as Tone },
  { day: "21", month: "Aug", title: "Leadership Lab", kind: "Capacity", status: "past", tone: "gold" as Tone },
  { day: "09", month: "Jun", title: "Joy Day", kind: "Celebration", status: "past", tone: "orange" as Tone },
];

export const opportunities = [
  { title: "Call for community storytellers", type: "Calls for Applications", deadline: "30 Nov 2026", open: true },
  { title: "Programme coordinator", type: "Vacancies", deadline: "15 Dec 2026", open: true },
  { title: "Partnership: well-being allies", type: "Partnerships", deadline: "Rolling", open: true },
  { title: "Small grants for youth-led ideas", type: "Funding Opportunities", deadline: "01 Sep 2026", open: false },
  { title: "Community announcement", type: "Community Announcements", deadline: "—", open: false },
];

export const regions = ["Kigali", "Northern", "Western", "Southern", "Eastern"];
