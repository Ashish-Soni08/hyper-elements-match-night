// One match, every output. Change this file and re-render: the email, page,
// scorecard PDF and share card all follow.

const ART = "https://raw.githubusercontent.com/Ashish-Soni08/off-the-glass/main/images";
const REPO = "https://raw.githubusercontent.com/Ashish-Soni08/hyper-elements-match-night/main";

export type Team = { name: string; players: [string, string] };
export type SetScore = [number, number];

export const match = {
  league: "Leipzig Padel · Friday League",
  round: "Week 12",
  date: "Friday, 27 November 2026",
  court: "Court 3, Leipzig",
  headline: "Won on the Star Point",
  summary:
    "Three sets, a 31-shot rally and a deciding game that went all the way to the new 2026 Star Point.",
  home: { name: "Ashish & Katharina", players: ["Ashish", "Katharina"] } as Team,
  away: { name: "Ajish & Felix", players: ["Ajish", "Felix"] } as Team,
  sets: [
    [6, 4],
    [3, 6],
    [7, 6],
  ] as SetScore[],
  stats: [
    { label: "Match time", value: "1h 42m" },
    { label: "Longest rally", value: "31 shots" },
    { label: "Smash Outs (x3)", value: "4" },
    { label: "Star Points played", value: "2" },
  ],
  mvp: {
    name: "Katharina",
    shot: "Lob",
    quote: "Every time they rushed the net, the lob sent them back to the glass.",
    // A solo portrait made for this card with scripts/hy-image.mjs (prompts/katharina-portrait.txt),
    // using her OFF THE GLASS crew sheet as the reference image.
    alt: "Katharina reaching high for the ball, OFF THE GLASS art",
    // 800px copy for the email and page, where it shows at 220–400px.
    image: { src: `${REPO}/assets/katharina-portrait-800.jpg`, width: 800, height: 450 },
    // Full size for the PDF, read from disk so it renders before the repo is pushed.
    imagePrint: { src: "../assets/katharina-portrait.jpg", width: 1920, height: 1080 },
  },
  // Full size for print and the share card.
  hero: { src: `${ART}/courts/leipzig.jpg`, width: 2560, height: 1440 },
  // A 1600px copy for the web page.
  heroWeb: { src: `${REPO}/assets/leipzig-1600.jpg`, width: 1600, height: 900 },
  // The email's shorter 16:7 crop of the same court, so the score shows sooner.
  heroBand: { src: `${REPO}/assets/leipzig-band.jpg`, width: 1200, height: 525 },
  next: {
    label: "Rematch: Week 13, same four, same glass",
    date: "Friday, 4 December 2026, 19:00",
  },
  artLink: { text: "See all the OFF THE GLASS art", href: "https://github.com/Ashish-Soni08/off-the-glass" },
};

export type Match = typeof match;

export const sideWon = (set: SetScore, side: 0 | 1) => set[side] > set[1 - side];

export const setsWon = (m: Match, side: 0 | 1) => m.sets.filter((set) => sideWon(set, side)).length;

export const winner = (m: Match): Team | null => {
  const home = setsWon(m, 0);
  const away = setsWon(m, 1);
  if (home === away) return null;
  return home > away ? m.home : m.away;
};

export const resultLine = (m: Match) => {
  const w = winner(m);
  if (!w) return `${m.home.name} and ${m.away.name} are level`;
  const loser = w === m.home ? m.away : m.home;
  return `${w.name} beat ${loser.name}`;
};
