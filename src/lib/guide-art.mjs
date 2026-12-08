// Emblem, accent class and glow colour for a guide, from its id and topics.
const GLOW = { "barrow-deeps": "#7dff6b", "hyjal-summit": "#ff7a3d", onyxia: "#e0405a", leveling: "#7fe3ff", all: "#b77cff" };
// In-game class colours; class and profession guides also get their in-game icon (public/icons/<name>.jpg).
export const CLASS_COLORS = { warrior: "#C69B6D", paladin: "#F48CBA", hunter: "#AAD372", rogue: "#FFF468", priest: "#FFFFFF", shaman: "#0070DD", mage: "#3FC7EB", warlock: "#8788EE", druid: "#FF7C0A" };
export const PROFESSIONS = ["alchemy", "blacksmithing", "enchanting", "engineering", "leatherworking", "tailoring", "herbalism", "mining", "skinning", "cooking", "first-aid", "fishing"];
export function guideArt(id, topics = []) {
  const parts = id.split("/");
  const last = parts.pop();
  const parent = parts.pop();
  const icon = ["barrow-deeps", "hyjal-summit", "onyxia", "leveling"].includes(last) ? last : topics.includes("leveling") && !topics.includes("raids") ? "leveling" : "raids";
  const accent = icon === "raids" ? "all" : icon;
  const isClass = parent === "classes" && last in CLASS_COLORS;
  const isProf = parent === "professions" && PROFESSIONS.includes(last);
  const img = isClass || isProf ? `/icons/${last}.jpg` : null;
  const classColor = isClass ? CLASS_COLORS[last] : null;
  return { icon, accent, glow: classColor ?? GLOW[accent], img, classColor };
}
