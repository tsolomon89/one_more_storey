import { notFound } from 'next/navigation';
import { CaptureStage } from '@/components/CaptureStage';

export const dynamic = 'force-dynamic';

/**
 * Isolated visual capture route strictly disabled in production and whenever
 * `OMS_CAPTURE_MODE !== '1'`. Uses the exact production RoomScene, HouseCutaway,
 * and ItemStrip components.
 */
export default async function CaptureTargetPage({
  params,
}: {
  params: Promise<{ targetId: string }>;
}) {
  if (process.env.NODE_ENV === 'production' || process.env.OMS_CAPTURE_MODE !== '1') {
    notFound();
  }

  const { targetId } = await params;
  return <CaptureStage targetId={targetId} />;
}
