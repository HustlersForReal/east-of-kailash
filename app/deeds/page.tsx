import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import DeedsClient from './client';

export const metadata: Metadata = pageMetadata({
  title: 'A Deed Is More Than A Document in East of Kailash',
  description: 'Explore sale deed, gift deed, will, partition, rent agreement and more. Expert drafting and registration across East of Kailash, Blocks A to G and Pincode 110065.',
  path: '/deeds',
});

export default function DeedsPage() {
  return <DeedsClient />;
}
