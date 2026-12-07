// Emblem, accent class and glow colour for a guide, from its id and topics.
const GLOW = { "barrow-deeps": "#7dff6b", "hyjal-summit": "#ff7a3d", onyxia: "#e0405a", leveling: "#7fe3ff", all: "#b77cff" };
export function guideArt(id, topics = []) {
  const last = id.split("/").pop();
  const icon = ["barrow-deeps", "hyjal-summit", "onyxia", "leveling"].includes(last) ? last : topics.includes("leveling") && !topics.includes("raids") ? "leveling" : "raids";
  const accent = icon === "raids" ? "all" : icon;
  return { icon, accent, glow: GLOW[accent] };
}
