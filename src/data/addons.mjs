// Forever Workshop addons: one entry per addon. `topics` decides where the addon card shows up
// (guide frontmatter `related_addons` picks explicitly; topics are the fallback).
// New daily addon = one new entry here (+ logo in public/addons/<slug>.png).
const WS = "https://forever-workshop.pages.dev";

export const ADDONS = [
  { slug: "muster", name: "Muster", logo: "muster", page: `${WS}/muster`, curseforge: "https://www.curseforge.com/wow/addons/muster-raid-builder",
    pitch: "Whisper-to-invite raid builder with per-role waitlists and a live LFM line for 10, 20 and 40-player raids.", topics: ["raids"] },
  { slug: "watchers-ledger", name: "Watchers Ledger", logo: "watchers-ledger", page: `${WS}/watchers-ledger`, curseforge: "https://www.curseforge.com/wow/addons/watchers-ledger",
    pitch: "Tracks The Watchers reputation and the five brooch shards for the Barrow Deeps door, for you, your alts and your group.", topics: ["raids", "reputation"] },
  { slug: "slotwatch", name: "Slotwatch", logo: "slotwatch", page: `${WS}/slotwatch`, curseforge: null,
    pitch: "Counts the instance cap for you, your alts and your group, and shows when the next slot frees up.", topics: ["dungeons", "raids"] },
  { slug: "pacekeeper", name: "Pacekeeper", logo: "pacekeeper", page: `${WS}/pacekeeper`, curseforge: null,
    pitch: "Raid night pace for raid leaders: projected finish against the planned end, wipes and a shared break timer.", topics: ["raids"] },
  { slug: "doorcheck", name: "Doorcheck", logo: "doorcheck", page: `${WS}/doorcheck`, curseforge: null,
    pitch: "Before Onyxia: who has the Drakefire Amulet in the bags, who left it in the bank, and who is under level 60.", topics: ["raids"] },
  { slug: "trainwise", name: "Trainwise", logo: "trainwise", page: `${WS}/trainwise`, curseforge: null,
    pitch: "At every level up: what is new at your class trainer and what it costs, read from the game for Forever's reworked ranks.", topics: ["leveling"] },
  { slug: "secondwind", name: "Second Wind", logo: "secondwind", page: `${WS}/secondwind`, curseforge: null,
    pitch: "Spirit healer or corpse run? Which items would break, how long the sickness lasts at your level, and how far your corpse is.", topics: ["leveling"] },
  { slug: "dingdiary", name: "Ding Diary", logo: "dingdiary", page: `${WS}/dingdiary`, curseforge: null,
    pitch: "A card with the story of every level: time, quest and kill XP, deaths, gold and zones, with your fastest level marked.", topics: ["leveling"] },
  { slug: "questscribe", name: "Questscribe", logo: "questscribe", page: `${WS}/questscribe`, curseforge: null,
    pitch: "Records a quest chain while you play it (NPC, zone, coordinates, level) and exports a clean step list. Help us confirm the attunements.", topics: ["leveling", "raids"] },
  { slug: "rollcall", name: "RollCall", logo: "rollcall", page: `${WS}/rollcall`, curseforge: "https://www.curseforge.com/wow/addons/rollcall-referee",
    pitch: "/roll referee: first roll counts, rerolls and wrong ranges are flagged, one click announces the winner.", topics: ["raids", "dungeons"] },
  { slug: "goodcompany", name: "Good Company", logo: "goodcompany", page: `${WS}/goodcompany`, curseforge: "https://www.curseforge.com/wow/addons/good-company",
    pitch: "After a run, thank your tank or healer with one click and collect the praise you receive.", topics: ["dungeons", "raids"] },
  { slug: "escortcheck", name: "EscortCheck", logo: "escortcheck", page: `${WS}/escortcheck`, curseforge: "https://www.curseforge.com/wow/addons/escortcheck",
    pitch: "Before an escort quest, see who has it, who is missing it and who is too far away.", topics: ["dungeons", "leveling"] },
  { slug: "hearthglow", name: "Hearthglow", logo: "hearthglow", page: `${WS}/hearthglow`, curseforge: "https://www.curseforge.com/wow/addons/hearthglow",
    pitch: "Reminds you to light a campfire before going AFK and shows the rested XP you gained.", topics: ["leveling"] },
  { slug: "talkkeys", name: "Talk Keys", logo: "talkkeys", page: `${WS}/talkkeys`, curseforge: "https://www.curseforge.com/wow/addons/talk-keys",
    pitch: "Space and 1-9 for NPC dialogs, with a two-step confirm on quest rewards.", topics: ["leveling"] },
  { slug: "perilwatch", name: "PerilWatch", logo: "perilwatch", page: "https://perilwatch-7g4.pages.dev", curseforge: "https://www.curseforge.com/wow/addons/perilwatch",
    pitch: "Danger alerts for elites, high-level mobs and risky spots while you level.", topics: ["leveling", "hardcore"] },
  { slug: "wanderlust", name: "Wanderlust", logo: "wanderlust", page: `${WS}/wanderlust`, curseforge: "https://www.curseforge.com/wow/addons/wanderlust-dailies",
    pitch: "Three tiny daily adventures, the same for everyone, with automatic check-off and streaks.", topics: ["leveling", "fun"] },
  { slug: "epitaph", name: "Epitaph", logo: "epitaph", page: `${WS}/epitaph`, curseforge: "https://www.curseforge.com/wow/addons/epitaph-tombstones",
    pitch: "A tombstone with a funny epitaph for every death, and a graveyard of your past ones.", topics: ["hardcore", "fun"] },
  { slug: "recipepocket", name: "Recipe Pocket", logo: "recipepocket", page: `${WS}/recipepocket`, curseforge: "https://www.curseforge.com/wow/addons/recipe-pocket",
    pitch: "Recipe tooltips show which of your characters knows it or can learn it.", topics: ["professions"] },
  { slug: "haul", name: "Haul", logo: "haul", page: `${WS}/haul`, curseforge: "https://www.curseforge.com/wow/addons/haul-tracker",
    pitch: "Live nodes per hour and gold per hour while gathering, with Auctionator prices.", topics: ["professions", "gold"] },
  { slug: "mailroom", name: "Mailroom", logo: "mailroom", page: `${WS}/mailroom`, curseforge: "https://www.curseforge.com/wow/addons/mailroom-receipts",
    pitch: "Empties your mailbox in one click, survives Internal Mail Error and gives you a receipt.", topics: ["gold"] },
  { slug: "postcards", name: "Postcards", logo: "postcards", page: `${WS}/postcards`, curseforge: "https://www.curseforge.com/wow/addons/travel-postcards",
    pitch: "Framed, captioned screenshots of the places you visit, collected in an album.", topics: ["fun"] },
  { slug: "podium", name: "Podium", logo: "podium", page: `${WS}/podium`, curseforge: "https://www.curseforge.com/wow/addons/podium-mvp",
    pitch: "MVP and awards for both teams after every battleground.", topics: ["pvp"] },
  { slug: "accents", name: "Accents", logo: "accents", page: `${WS}/accents`, curseforge: "https://www.curseforge.com/wow/addons/accents",
    pitch: "Talk like a pirate, dwarf, goblin or murloc in chat.", topics: ["fun"] },
  { slug: "voicebox", name: "Voicebox", logo: "voicebox", page: `${WS}/voicebox`, curseforge: "https://www.curseforge.com/wow/addons/voicebox",
    pitch: "Plays the game's own voice lines for hi, ty, lol and gg in chat.", topics: ["fun"] },
  { slug: "clownsuit", name: "Clown Suit", logo: "clownsuit", page: `${WS}/clownsuit`, curseforge: "https://www.curseforge.com/wow/addons/clown-suit",
    pitch: "A 0-100 clown score for your leveling gear, with a rank and a tip.", topics: ["fun", "leveling"] },
  { slug: "reallifebuffs", name: "Real-Life Buffs", logo: "reallifebuffs", page: `${WS}/reallifebuffs`, curseforge: "https://www.curseforge.com/wow/addons/real-life-buffs",
    pitch: "Water, posture, eyes and stretch reminders as buffs, never in combat.", topics: ["fun"] },
];

export const addonBySlug = (slug) => ADDONS.find((a) => a.slug === slug);

// Newest daily addon, shown on the home page. Update together with DAILY-PIPELINE.
export const DAILY_ADDON = "watchers-ledger";
