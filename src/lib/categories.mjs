// News categories: the flags on news tiles and the filter chips on /news/. Order = chip order.
export const CATEGORIES = {
  classes: { label: "Classes", color: "var(--epic)" },
  professions: { label: "Professions", color: "var(--green)" },
  raids: { label: "Raids & dungeons", color: "var(--ember)" },
  leveling: { label: "Leveling", color: "var(--blue)" },
  pvp: { label: "PvP", color: "var(--blood)" },
  reputation: { label: "Reputation", color: "var(--frost)" },
  economy: { label: "Gold & economy", color: "var(--gold)" },
  hardcore: { label: "Hardcore", color: "var(--red)" },
  events: { label: "Events", color: "var(--orange)" },
  general: { label: "General", color: "var(--mut)" },
};
export const CATEGORY_KEYS = Object.keys(CATEGORIES);
