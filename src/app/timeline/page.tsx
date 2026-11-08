import type { Metadata } from 'next';
import SaleTimeline from '@/components/SaleTimeline';

export const metadata: Metadata = {
  title: 'Sale Timeline · LunaArt Terminal',
};

export default function TimelinePage() {
  return <SaleTimeline />;
}
