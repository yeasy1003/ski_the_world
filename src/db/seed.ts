import { getSeasonLabel } from "@/src/lib/season";

type SeedResort = {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  terrain: string;
  seasonWindow: string;
  access: string;
  highlight: string;
  goodFor: string;
};

type SeedSkiRecord = {
  id: string;
  externalRecordId: string;
  source: "feishu_import" | "manual";
  date: string;
  resortSlug: string;
  resortName: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  distanceKm: number;
  effectiveSkiMinutes: number;
  notes: string;
};

export const seededResorts: SeedResort[] = [
  {
    id: "resort_wanlong",
    slug: "wanlong",
    name: "Wanlong",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Fast groomers, sport-oriented upper sections, strong carving rhythm",
    seasonWindow: "November to March",
    access: "Beijing HSR + Chongli transfer",
    highlight: "Strong snowmaking and a ski-first atmosphere make it one of the sharpest Chongli training mountains.",
    goodFor: "strong intermediates, carving weekends, training-focused trips"
  },
  {
    id: "resort_genting_secret_garden",
    slug: "genting-secret-garden",
    name: "Genting Secret Garden",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Mixed groomers, park flow, Olympic freestyle venue infrastructure",
    seasonWindow: "Late November to early April",
    access: "Beijing HSR + Taizicheng transfer",
    highlight: "A balanced Chongli destination with freeride-adjacent energy and a smoother stay-and-ski loop.",
    goodFor: "mixed groups, progression trips, destination weekends"
  },
  {
    id: "resort_snow_ruyi",
    slug: "snow-ruyi",
    name: "Snow Ruyi",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Olympic venue-facing groomers and sightseeing-oriented cruising",
    seasonWindow: "December to March",
    access: "Taizicheng rail + Olympic corridor transfer",
    highlight: "More scenic and landmark-driven than hardcore, useful for social ski days built around the Olympic venue.",
    goodFor: "short trips, Olympic venue visits, social ski days"
  },
  {
    id: "resort_thaiwoo",
    slug: "thaiwoo",
    name: "Thaiwoo",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Large resort base, mixed groomers, lively village footprint",
    seasonWindow: "November to March",
    access: "Beijing HSR + resort shuttle",
    highlight: "One of the most complete resort-style choices in Chongli, especially if lodging and dining matter as much as laps.",
    goodFor: "destination weekends, mixed ability, resort-style stays"
  },
  {
    id: "resort_fulong",
    slug: "fulong",
    name: "Fulong",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Town-adjacent groomers, night skiing, low-friction daily loops",
    seasonWindow: "November to March",
    access: "Chongli rail + short city transfer",
    highlight: "The easiest Chongli option for a quick in-and-out ski weekend with minimal transfer friction.",
    goodFor: "weekend trips, first Chongli visits, night skiing"
  },
  {
    id: "resort_cuiyunshan_galaxy",
    slug: "cuiyunshan-galaxy",
    name: "Cuiyunshan Galaxy",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Quieter pistes, mellow family lines, lighter mountain rhythm",
    seasonWindow: "December to March",
    access: "Beijing HSR + Chongli transfer",
    highlight: "A calmer Chongli mountain when you want space, easier pacing, and less pressure than the busiest bases.",
    goodFor: "families, low-pressure weekends, recovery days"
  },
  {
    id: "resort_dolomiti",
    slug: "dolomiti",
    name: "Dolomiti",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Compact groomers, teaching terrain, progression-friendly laps",
    seasonWindow: "December to March",
    access: "Beijing road trip + resort transfer",
    highlight: "A smaller footprint, but efficient for lessons, drills, and skill-focused days.",
    goodFor: "beginners, coaching, focused progression"
  },
  {
    id: "resort_shixuechuan",
    slug: "shixuechuan",
    name: "Shixuechuan",
    country: "China",
    region: "Chongli, Hebei, China",
    terrain: "Newer beginner-to-intermediate terrain mix with broader cruising lanes",
    seasonWindow: "December to March",
    access: "Beijing HSR + Chongli transfer",
    highlight: "Useful as a lower-pressure addition to the Chongli circuit when you want fresh terrain without the busiest bases.",
    goodFor: "new riders, exploratory weekends, mixed pace groups"
  },
  {
    id: "resort_koktokay",
    slug: "koktokay",
    name: "Koktokay",
    country: "China",
    region: "Altay, Xinjiang, China",
    terrain: "Long fall-line vertical, dry snow, serious big-mountain rhythm",
    seasonWindow: "November to April",
    access: "Fuyun airport + mountain transfer",
    highlight: "One of the strongest domestic destinations for steepness, vertical, and destination-grade ski days.",
    goodFor: "advanced skiers, destination powder trips, vertical-focused days"
  },
  {
    id: "resort_jikepulin",
    slug: "jikepulin",
    name: "Jikepulin",
    country: "China",
    region: "Altay, Xinjiang, China",
    terrain: "Natural snow, tree lines, expansive terrain around Hemu",
    seasonWindow: "Early December to mid April",
    access: "Altay airport + Hemu transfer",
    highlight: "Remote, high-quality snow and a memorable destination feel make it one of the most aspirational domestic trips.",
    goodFor: "powder hunters, destination trips, adventurous groups"
  },
  {
    id: "resort_jiangjunshan",
    slug: "jiangjunshan",
    name: "Jiangjunshan",
    country: "China",
    region: "Altay, Xinjiang, China",
    terrain: "City-adjacent groomers with approachable vertical and fast daily access",
    seasonWindow: "December to March",
    access: "Altay city + short drive",
    highlight: "An easy Xinjiang daily-driver mountain if you want dependable laps without remote logistics.",
    goodFor: "daily skiing, mixed ability, short Altay stays"
  },
  {
    id: "resort_silk_road",
    slug: "silk-road",
    name: "Silk Road",
    country: "China",
    region: "Urumqi, Xinjiang, China",
    terrain: "Forest-lined groomers, learning terrain, city-adjacent resort skiing",
    seasonWindow: "December to March",
    access: "Urumqi + highway transfer",
    highlight: "The most straightforward Xinjiang resort option for family travel and shorter city-based ski holidays.",
    goodFor: "families, short holidays, warm-up trips"
  },
  {
    id: "resort_songhua_lake",
    slug: "songhua-lake",
    name: "Songhua Lake",
    country: "China",
    region: "Jilin, Northeast China",
    terrain: "Long groomers, lake views, polished resort circulation",
    seasonWindow: "November to March",
    access: "Jilin/Changchun transfer",
    highlight: "A polished all-round destination with one of the cleanest resort loops in the Northeast.",
    goodFor: "intermediates, repeat weekends, resort-style skiing"
  },
  {
    id: "resort_beidahu",
    slug: "beidahu",
    name: "Beidahu",
    country: "China",
    region: "Jilin, Northeast China",
    terrain: "Race-oriented pistes, stronger vertical, training-friendly layout",
    seasonWindow: "November to March",
    access: "Jilin/Changchun transfer",
    highlight: "A benchmark domestic sport mountain with stronger line choice and more serious skiing intent.",
    goodFor: "advanced skiers, carving, race training"
  },
  {
    id: "resort_changbaishan",
    slug: "changbaishan",
    name: "Changbaishan",
    country: "China",
    region: "Baishan, Northeast China",
    terrain: "Resort-integrated groomers, family-friendly slope network",
    seasonWindow: "November to March",
    access: "Changbaishan airport + resort transfer",
    highlight: "The most vacation-oriented Northeast destination, balancing skiing with a fuller hotel and holiday experience.",
    goodFor: "families, holiday trips, mixed non-ski groups"
  },
  {
    id: "resort_niseko_united",
    slug: "niseko-united",
    name: "Niseko United",
    country: "Japan",
    region: "Hokkaido, Japan",
    terrain: "Powder-rich, mixed-ability terrain",
    seasonWindow: "December to March",
    access: "Sapporo CTS + coach transfer",
    highlight: "Reliable powder and a mature destination footprint for multi-day stays.",
    goodFor: "return trips, groups, mixed ability"
  },
  {
    id: "resort_nozawa_onsen",
    slug: "nozawa-onsen",
    name: "Nozawa Onsen",
    country: "Japan",
    region: "Nagano, Japan",
    terrain: "Long groomers, tree pockets, strong intermediate flow",
    seasonWindow: "December to April",
    access: "Tokyo rail + resort shuttle",
    highlight: "Classic village atmosphere with a walkable post-ski experience.",
    goodFor: "intermediates, culture-first trips"
  },
  {
    id: "resort_whistler_blackcomb",
    slug: "whistler-blackcomb",
    name: "Whistler Blackcomb",
    country: "Canada",
    region: "British Columbia, Canada",
    terrain: "Large-scale alpine terrain with deep vertical",
    seasonWindow: "November to May",
    access: "Vancouver airport + highway transfer",
    highlight: "Big-mountain progression and strong infrastructure for longer stays.",
    goodFor: "advanced skiers, longer destination trips"
  },
  {
    id: "resort_verbier",
    slug: "verbier",
    name: "Verbier",
    country: "Switzerland",
    region: "Valais, Switzerland",
    terrain: "Steep alpine terrain and high-end off-piste culture",
    seasonWindow: "December to April",
    access: "Geneva rail + mountain transfer",
    highlight: "A premium resort with serious terrain and a strong international profile.",
    goodFor: "expert skiers, premium trips"
  }
];

export const seededSkiRecords: SeedSkiRecord[] = [
  {
    id: "record_20250111_niseko",
    externalRecordId: "feishu-record-20250111-niseko",
    source: "feishu_import",
    date: "2025-01-11",
    resortSlug: "niseko-united",
    resortName: "Niseko United",
    startTime: "08:55",
    endTime: "14:08",
    durationMinutes: 313,
    distanceKm: 30.5,
    effectiveSkiMinutes: 236,
    notes: "Cold morning with soft snow and a stronger second half."
  },
  {
    id: "record_20250113_niseko",
    externalRecordId: "feishu-record-20250113-niseko",
    source: "feishu_import",
    date: "2025-01-13",
    resortSlug: "niseko-united",
    resortName: "Niseko United",
    startTime: "09:12",
    endTime: "13:58",
    durationMinutes: 286,
    distanceKm: 27.9,
    effectiveSkiMinutes: 215,
    notes: "Visibility improved and lap rhythm stayed efficient."
  },
  {
    id: "record_20250222_nozawa",
    externalRecordId: "feishu-record-20250222-nozawa",
    source: "manual",
    date: "2025-02-22",
    resortSlug: "nozawa-onsen",
    resortName: "Nozawa Onsen",
    startTime: "08:41",
    endTime: "14:27",
    durationMinutes: 346,
    distanceKm: 33.2,
    effectiveSkiMinutes: 262,
    notes: "Long groomer day with better endurance than expected."
  },
  {
    id: "record_20260112_niseko",
    externalRecordId: "feishu-record-20260112-niseko",
    source: "feishu_import",
    date: "2026-01-12",
    resortSlug: "niseko-united",
    resortName: "Niseko United",
    startTime: "09:03",
    endTime: "14:13",
    durationMinutes: 310,
    distanceKm: 32.4,
    effectiveSkiMinutes: 242,
    notes: "Storm day, lower mountain laps, deep legs by noon."
  },
  {
    id: "record_20260114_niseko",
    externalRecordId: "feishu-record-20260114-niseko",
    source: "feishu_import",
    date: "2026-01-14",
    resortSlug: "niseko-united",
    resortName: "Niseko United",
    startTime: "09:18",
    endTime: "13:54",
    durationMinutes: 276,
    distanceKm: 28.1,
    effectiveSkiMinutes: 221,
    notes: "Clearer visibility and faster laps off the main lifts."
  },
  {
    id: "record_20260221_nozawa",
    externalRecordId: "feishu-record-20260221-nozawa",
    source: "manual",
    date: "2026-02-21",
    resortSlug: "nozawa-onsen",
    resortName: "Nozawa Onsen",
    startTime: "08:36",
    endTime: "14:38",
    durationMinutes: 362,
    distanceKm: 35.7,
    effectiveSkiMinutes: 288,
    notes: "Long groomer day with stronger afternoon legs than expected."
  }
];

export function buildSeededRecordsByResortSlug() {
  return seededSkiRecords.map((record) => ({
    ...record,
    season: getSeasonLabel(record.date)
  }));
}
