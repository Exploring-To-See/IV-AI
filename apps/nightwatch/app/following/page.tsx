import type { Metadata } from "next";
import { getArtists, getNotifications, getPromoters, getTours, getVenues, getFestivals, getAllUpcoming } from "@/lib/api";
import { FollowingView } from "@/components/following-view";

export const metadata: Metadata = { title: "Following & alerts", robots: { index: false } };

export default async function FollowingPage() {
  const [notifications, artists, venues, promoters, tours, festivals, events] = await Promise.all([getNotifications(), getArtists(), getVenues(), getPromoters(), getTours(), getFestivals(), getAllUpcoming()]);
  // The client view only needs names and links. The backend serves this as GET /me/following.
  const directory = [
    ...artists.map((a) => ({ key: `artist:${a.id}`, kind: "artist" as const, id: a.id, name: a.name, sub: a.basedIn, href: `/artist/${a.slug}`, pal: a.palette })),
    ...venues.map((v) => ({ key: `venue:${v.id}`, kind: "venue" as const, id: v.id, name: v.name, sub: v.area, href: `/venue/${v.slug}`, pal: v.palette })),
    ...promoters.map((p) => ({ key: `promoter:${p.id}`, kind: "promoter" as const, id: p.id, name: p.name, sub: "Promoter", href: `/promoter/${p.slug}`, pal: p.palette })),
    ...tours.map((t) => ({ key: `tour:${t.id}`, kind: "tour" as const, id: t.id, name: artists.find((a) => a.id === t.artistId)!.name, sub: "India tour", href: `/tours/${t.slug}`, pal: t.palette })),
    ...festivals.map((f) => ({ key: `festival:${f.id}`, kind: "festival" as const, id: f.id, name: f.name, sub: "Festival", href: `/festivals/${f.slug}`, pal: f.palette })),
  ];
  const suggestions = directory.filter((d) => d.kind === "artist" || d.kind === "promoter").slice(0, 8);
  const savedEvents = events.map((e) => ({ id: e.id, slug: e.slug, title: e.title, startsAt: e.startsAt, venue: e.venueName }));
  return <FollowingView notifications={notifications} directory={directory} suggestions={suggestions} events={savedEvents} />;
}
