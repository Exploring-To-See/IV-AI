import { notFound } from "next/navigation";
import { getEvent } from "@/lib/api";
import { EventDetail } from "@/components/event-detail";
import { Sheet } from "@/components/sheet";

export default async function EventSheet({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = await getEvent(slug);
  if (!e) notFound();
  return (
    <Sheet title={e.title} href={`/event/${e.slug}`}>
      <EventDetail e={e} inSheet />
    </Sheet>
  );
}
