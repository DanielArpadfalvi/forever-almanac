// Raid reset schedule. Computed in the browser, no rebuild needed.
// Sources (third-party, citing Blizzard's Dec 3 post; NOT yet verified in game):
//  - timesaver.gg "WoW Forever Raid Lockouts: Official Reset Times"
//  - coachcarry.com notes the reset is not separately published by Blizzard
// VERIFY on Dec 9 in game (/raidinfo) and flip `verified` to true.
export const RAIDS_OPEN_UTC = "2026-12-09T23:00:00Z"; // Dec 9, 3:00 pm PST, global unlock

export const RAIDS = [
  { slug: "barrow-deeps", name: "The Barrow Deeps", size: 10 },
  { slug: "hyjal-summit", name: "Hyjal Summit", size: 20 },
  { slug: "onyxia", name: "Onyxia's Lair", size: 40 },
];

// All raids in a region reset at the same weekly time (as reported). Times as IANA zone + local wall clock.
export const REGIONS = [
  { id: "na", label: "Americas & Oceania", tz: "America/Los_Angeles", weekday: 2, hour: 7, minute: 0 }, // Tue 07:00 PT
  { id: "eu", label: "Europe", tz: "Europe/Paris", weekday: 3, hour: 5, minute: 0 }, // Wed 05:00 CET
  { id: "kr", label: "Korea / Taiwan", tz: "Asia/Seoul", weekday: 4, hour: 8, minute: 0 }, // Thu 08:00 KST
];

export const RESETS_VERIFIED = false;
