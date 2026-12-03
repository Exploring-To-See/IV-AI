/**
 * SAMPLE DATA. Every artist, venue, promoter, festival and event below is invented for the
 * design preview. Cities and neighbourhoods are real; nothing else is. The backend replaces
 * this file entirely (see BACKEND.md).
 */
import type { Artist, City, Genre, Hub, Palette, Promoter, Venue } from "../types";

export const PALETTES: Palette[] = [
  ["#2b1a6b", "#ff4f7b", "#f5ecff"],
  ["#0d3b3a", "#d6ff4a", "#eaffd0"],
  ["#3b0d0d", "#ff7a2f", "#ffe6d6"],
  ["#101a3d", "#4fc3ff", "#e0f4ff"],
  ["#2a0f33", "#c86bff", "#f7e6ff"],
  ["#161616", "#f4ff5c", "#ffffff"],
  ["#3d2a0a", "#ffc24a", "#fff3d6"],
  ["#0f2b1d", "#3dffb0", "#dcfff0"],
  ["#1c0b2e", "#ff3df2", "#ffe0fb"],
  ["#062433", "#00e0c6", "#d8fffa"],
];
const pal = (i: number) => PALETTES[i % PALETTES.length];

export const CITIES: City[] = [
  { slug: "mumbai", name: "Mumbai", areas: ["Bandra", "Lower Parel", "Andheri", "Khar", "Colaba", "Worli"], tagline: "Warehouses in Lower Parel, rooftops in Bandra, afters till sunrise." },
  { slug: "delhi-ncr", name: "Delhi NCR", areas: ["Hauz Khas", "Aerocity", "Connaught Place", "Gurugram", "Mehrauli"], tagline: "Big rooms, bigger lineups, and Hauz Khas on a Friday." },
  { slug: "bengaluru", name: "Bengaluru", areas: ["Indiranagar", "Koramangala", "MG Road", "Whitefield", "HSR Layout"], tagline: "India's most loyal techno crowd, and the 1 AM curfew they party around." },
  { slug: "goa", name: "Goa", areas: ["Vagator", "Anjuna", "Assagao", "Morjim", "Panjim"], tagline: "Sundowners, beach raves and the whole of December." },
  { slug: "pune", name: "Pune", areas: ["Koregaon Park", "Baner", "Viman Nagar", "Kalyani Nagar"], tagline: "Koregaon Park nights and a growing underground." },
  { slug: "hyderabad", name: "Hyderabad", areas: ["Jubilee Hills", "Banjara Hills", "Gachibowli", "Hitec City"], tagline: "Jubilee Hills rooftops and big commercial nights." },
  { slug: "kolkata", name: "Kolkata", areas: ["Park Street", "Salt Lake", "New Town", "Ballygunge"], tagline: "Park Street classics and a new wave of Bolly-tech." },
  { slug: "chennai", name: "Chennai", areas: ["ECR", "Nungambakkam", "Alwarpet", "OMR"], tagline: "ECR sundowners and a quietly great house scene." },
];

export const GENRES: Genre[] = [
  { slug: "techno", name: "Techno" },
  { slug: "house", name: "House" },
  { slug: "melodic", name: "Melodic" },
  { slug: "bollywood-techno", name: "Bolly-tech" },
  { slug: "bollywood", name: "Bollywood" },
  { slug: "hip-hop", name: "Hip-hop" },
  { slug: "commercial", name: "Commercial" },
  { slug: "trance", name: "Psy & trance" },
  { slug: "live", name: "Live gigs" },
];

export const ARTISTS: Artist[] = [
  { id: "a1", slug: "kaal-bhairav-sound", name: "Kaal Bhairav Sound", genres: ["melodic", "techno"], basedIn: "Mumbai", bio: "Melodic techno duo known for long, slow-building sets with live percussion.", instagram: "kaalbhairav.sound", links: [], followers: 12400, palette: pal(3) },
  { id: "a2", slug: "mira-dass", name: "Mira Dass", genres: ["techno"], basedIn: "Bengaluru", bio: "Hard, fast and loud. Resident at Bunker 7.", instagram: "miradass", links: [], followers: 8100, palette: pal(2) },
  { id: "a3", slug: "rhea-k", name: "DJ Rhea K", genres: ["bollywood-techno", "bollywood"], basedIn: "Mumbai", bio: "Bollywood hooks over four-to-the-floor kicks.", instagram: "djrheak", links: [], followers: 21800, palette: pal(0) },
  { id: "a4", slug: "oceanic-collective", name: "Oceanic Collective", genres: ["house"], basedIn: "Lisbon, PT", bio: "Afro and organic house trio on their first India run.", links: [], followers: 9600, international: true, palette: pal(9) },
  { id: "a5", slug: "lowfreq", name: "Lowfreq", genres: ["techno"], basedIn: "Bengaluru", links: [], followers: 4200, palette: pal(5) },
  { id: "a6", slug: "dhuaan", name: "Dhuaan", genres: ["techno", "melodic"], basedIn: "Delhi", links: [], followers: 6300, palette: pal(4) },
  { id: "a7", slug: "anoushka-v", name: "Anoushka V", genres: ["house"], basedIn: "Delhi", bio: "Deep house selector and radio host.", links: [], followers: 7700, palette: pal(7) },
  { id: "a8", slug: "nikhil-s", name: "DJ Nikhil S", genres: ["bollywood", "commercial"], basedIn: "Delhi", links: [], followers: 15200, palette: pal(6) },
  { id: "a9", slug: "mc-tarang", name: "MC Tarang", genres: ["hip-hop"], basedIn: "Mumbai", bio: "Battle rapper turned host of the city's longest-running cypher.", links: [], followers: 18900, palette: pal(8) },
  { id: "a10", slug: "lata-loops", name: "Lata Loops", genres: ["house"], basedIn: "Bengaluru", bio: "Disco edits of old Hindi film songs.", links: [], followers: 5400, palette: pal(1) },
  { id: "a11", slug: "goa-trance-unit", name: "Goa Trance Unit", genres: ["trance"], basedIn: "Goa", links: [], followers: 11100, palette: pal(7) },
  { id: "a12", slug: "rono-b", name: "Rono B", genres: ["bollywood-techno"], basedIn: "Kolkata", links: [], followers: 3900, palette: pal(2) },
  { id: "a13", slug: "siddh", name: "Siddh", genres: ["commercial", "hip-hop"], basedIn: "Hyderabad", links: [], followers: 6800, palette: pal(4) },
  { id: "a14", slug: "kshitij", name: "Kshitij", genres: ["techno"], basedIn: "Pune", links: [], followers: 2900, palette: pal(5) },
  { id: "a15", slug: "selvi", name: "Selvi", genres: ["house"], basedIn: "Chennai", links: [], followers: 3600, palette: pal(9) },
  { id: "a16", slug: "vantablack-ensemble", name: "Vantablack Ensemble", genres: ["techno"], basedIn: "Berlin, DE", bio: "Industrial techno live act. Three India dates this winter.", links: [], followers: 28400, international: true, palette: pal(5) },
  { id: "a17", slug: "the-koramangala-kids", name: "The Koramangala Kids", genres: ["live"], basedIn: "Bengaluru", bio: "Five-piece indie rock band.", links: [], followers: 13300, palette: pal(6) },
  { id: "a18", slug: "noor", name: "Noor", genres: ["melodic", "house"], basedIn: "Hyderabad", links: [], followers: 4100, palette: pal(0) },
  { id: "a19", slug: "saanp-crew", name: "Saanp Crew", genres: ["hip-hop"], basedIn: "Mumbai", links: [], followers: 9900, palette: pal(1) },
  { id: "a20", slug: "aurora-veil", name: "Aurora Veil", genres: ["melodic", "trance"], basedIn: "Tel Aviv, IL", bio: "Melodic and progressive. Playing beaches and festivals this season.", links: [], followers: 41200, international: true, palette: pal(8) },
];

export const VENUES: Venue[] = [
  { id: "v1", slug: "antiloop-bandra", name: "Antiloop", city: "mumbai", area: "Bandra", kind: "club", capacity: 400, instagram: "antiloop.bom", phone: "+91 00000 00101", usualEntry: { minAge: 21, policy: "Couples and women free before 11 PM", cover: 1000, coverNote: "Redeemable on food and drinks", dressCode: "Smart casual, no shorts" }, followers: 14200, palette: pal(0) },
  { id: "v2", slug: "warehouse-lower-parel", name: "The Mill Warehouse", city: "mumbai", area: "Lower Parel", kind: "warehouse", capacity: 1200, instagram: "millwarehouse", usualEntry: { minAge: 21 }, followers: 22100, claimed: true, palette: pal(5) },
  { id: "v3", slug: "rooftop-22-andheri", name: "Rooftop 22", city: "mumbai", area: "Andheri", kind: "rooftop", capacity: 300, instagram: "rooftop22", usualEntry: { minAge: 21 }, followers: 6100, palette: pal(6) },
  { id: "v4", slug: "blue-room-khar", name: "Blue Room", city: "mumbai", area: "Khar", kind: "bar", capacity: 180, instagram: "blueroom.khar", phone: "+91 00000 00104", usualEntry: { minAge: 21, policy: "Stag entry ₹2,000, couples ₹1,500" }, followers: 5200, palette: pal(3) },
  { id: "v5", slug: "kitty-hall-aerocity", name: "Kitty Hall", city: "delhi-ncr", area: "Aerocity", kind: "club", capacity: 600, instagram: "kittyhall.del", usualEntry: { minAge: 21, dressCode: "No sportswear" }, followers: 19800, palette: pal(4) },
  { id: "v6", slug: "raasta-hauz-khas", name: "Raasta Social", city: "delhi-ncr", area: "Hauz Khas", kind: "lounge", capacity: 350, instagram: "raastasocial", phone: "+91 00000 00106", usualEntry: { minAge: 21, policy: "Couples only after 10 PM", cover: 1500 }, followers: 11700, palette: pal(6) },
  { id: "v7", slug: "bunker-7-indiranagar", name: "Bunker 7", city: "bengaluru", area: "Indiranagar", kind: "club", capacity: 450, instagram: "bunker7.blr", usualEntry: { minAge: 21 }, followers: 17600, claimed: true, palette: pal(5) },
  { id: "v8", slug: "live-hall-koramangala", name: "Live Hall", city: "bengaluru", area: "Koramangala", kind: "bar", capacity: 500, instagram: "livehall.blr", usualEntry: { minAge: 18 }, followers: 9300, palette: pal(1) },
  { id: "v9", slug: "pebble-club", name: "Pebble Club", city: "bengaluru", area: "MG Road", kind: "open-air", capacity: 800, instagram: "pebbleclub", usualEntry: { minAge: 21, cover: 500 }, followers: 8800, palette: pal(7) },
  { id: "v10", slug: "shack-9-vagator", name: "Shack 9", city: "goa", area: "Vagator", kind: "beach", capacity: 1500, instagram: "shack9goa", usualEntry: { minAge: 18 }, followers: 25400, palette: pal(9) },
  { id: "v11", slug: "jungle-deck-assagao", name: "Jungle Deck", city: "goa", area: "Assagao", kind: "open-air", capacity: 900, instagram: "jungledeck", usualEntry: { minAge: 18 }, followers: 13900, palette: pal(7) },
  { id: "v12", slug: "velvet-room-park-street", name: "Velvet Room", city: "kolkata", area: "Park Street", kind: "club", capacity: 350, instagram: "velvetroom.cal", phone: "+91 00000 00112", usualEntry: { minAge: 21, cover: 500 }, followers: 7400, palette: pal(2) },
  { id: "v13", slug: "sky-deck-jubilee-hills", name: "Sky Deck", city: "hyderabad", area: "Jubilee Hills", kind: "rooftop", capacity: 400, instagram: "skydeck.hyd", usualEntry: { minAge: 21, policy: "Stag ₹2,000 cover" }, followers: 10200, palette: pal(4) },
  { id: "v14", slug: "low-spirits-koregaon-park", name: "Low Spirits", city: "pune", area: "Koregaon Park", kind: "bar", capacity: 250, instagram: "lowspirits.pune", usualEntry: { minAge: 21 }, followers: 8600, palette: pal(0) },
  { id: "v15", slug: "coastline-ecr", name: "Coastline", city: "chennai", area: "ECR", kind: "beach", capacity: 600, instagram: "coastline.ecr", usualEntry: { minAge: 21 }, followers: 6900, palette: pal(9) },
  { id: "v16", slug: "dome-worli", name: "The Dome", city: "mumbai", area: "Worli", kind: "arena", capacity: 6000, followers: 31000, palette: pal(8) },
];

export const PROMOTERS: Promoter[] = [
  { id: "p1", slug: "ritual-collective", name: "Ritual Collective", cities: ["mumbai", "bengaluru", "goa"], genres: ["techno", "melodic"], instagram: "ritual.collective", about: "Warehouse techno nights since 2019. Secret locations, announced 48 hours out.", followers: 26300, claimed: true, palette: pal(5) },
  { id: "p2", slug: "desi-drop", name: "Desi Drop", cities: ["mumbai", "delhi-ncr", "kolkata", "hyderabad"], genres: ["bollywood-techno", "bollywood"], instagram: "desidrop", about: "Bollywood, but make it a rave.", followers: 34100, palette: pal(0) },
  { id: "p3", slug: "sundown-society", name: "Sundown Society", cities: ["goa", "mumbai", "chennai"], genres: ["house", "melodic"], instagram: "sundownsociety", about: "Sunset to sunrise. Open-air house.", followers: 18700, palette: pal(9) },
  { id: "p4", slug: "cypher-city", name: "Cypher City", cities: ["mumbai", "delhi-ncr"], genres: ["hip-hop"], instagram: "cyphercity", about: "Hip-hop nights, battles and showcases.", followers: 15200, palette: pal(8) },
  { id: "p5", slug: "frequency-tours", name: "Frequency Tours", cities: ["mumbai", "delhi-ncr", "bengaluru", "goa", "pune", "hyderabad", "chennai", "kolkata"], genres: ["techno", "house", "melodic"], instagram: "frequency.tours", about: "Brings international DJs to India. Tour promoter.", followers: 41900, claimed: true, palette: pal(3) },
  { id: "p6", slug: "south-side-sessions", name: "South Side Sessions", cities: ["chennai", "hyderabad", "bengaluru"], genres: ["house", "commercial"], instagram: "southsidesessions", followers: 7200, palette: pal(7) },
];

export const HUBS: Hub[] = [
  { slug: "new-years-eve", name: "New Year's Eve 2027", from: "2026-12-31T06:00:00+05:30", to: "2027-01-01T06:00:00+05:30", blurb: "Every NYE party, rave and countdown in India, sorted by city, price and vibe.", palette: pal(8) },
  { slug: "goa-december", name: "Goa in December", from: "2026-12-01T00:00:00+05:30", to: "2027-01-05T06:00:00+05:30", blurb: "Festival season in Goa: beach raves, sundowners and the big three-day weekends.", palette: pal(9) },
  { slug: "christmas-weekend", name: "Christmas Weekend", from: "2026-12-24T06:00:00+05:30", to: "2026-12-28T06:00:00+05:30", blurb: "Christmas Eve to Sunday: the nights worth going out for.", palette: pal(1) },
];

export const cityName = (slug: string) => CITIES.find((c) => c.slug === slug)?.name ?? slug;
export const genreName = (slug: string) => GENRES.find((g) => g.slug === slug)?.name ?? slug;
