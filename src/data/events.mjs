// Event calendar. Hand-maintained; the digest agent may propose additions via PR.
// date/end are UTC ISO strings. `confirmed: false` = announced without an exact date.
export const EVENTS = [
  {
    id: "raids-open-2026-12-09",
    title: "Raids open: The Barrow Deeps, Hyjal Summit, Onyxia's Lair",
    start: "2026-12-09T23:00:00Z",
    end: null,
    confirmed: true,
    note: "Global unlock, reported as 3:00 pm PST.",
    source: "https://timesaver.gg/blog/wow-forever-raids-release-date-sizes",
    link: "/guides/raids/",
  },
  {
    id: "first-na-reset-2026-12-15",
    title: "First raid reset (Americas)",
    start: "2026-12-15T15:00:00Z",
    end: null,
    confirmed: false,
    note: "First lockout is shorter in the Americas because the unlock is global. Verify in game.",
    source: "https://timesaver.gg/blog/wow-forever-raid-lockouts-reset",
    link: "/resets/",
  },
  {
    id: "first-eu-reset-2026-12-16",
    title: "First raid reset (Europe)",
    start: "2026-12-16T04:00:00Z",
    end: null,
    confirmed: false,
    note: "Reported as Wednesday 05:00 CET. Verify in game.",
    source: "https://timesaver.gg/blog/wow-forever-raid-lockouts-reset",
    link: "/resets/",
  },
  {
    id: "hardcore-winter-2027",
    title: "Hardcore mode (winter, date not announced)",
    start: null,
    end: null,
    confirmed: false,
    note: "Announced for winter without a date.",
    source: "https://timesaver.gg/blog/wow-forever-roadmap-after-launch",
    link: null,
  },
];
