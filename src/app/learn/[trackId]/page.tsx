import { notFound } from "next/navigation";
import { TrackOverview } from "@/components/track-overview";
import { findTrack, learnTracks } from "@/lib/tracks";

export function generateStaticParams() {
  return learnTracks().map((track) => ({ trackId: track.id }));
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ trackId: string }>;
}) {
  const { trackId } = await params;
  const track = findTrack(trackId);
  if (!track || !track.modules) notFound();

  return <TrackOverview trackId={track.id} />;
}
