import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/site';
import { sectorImage, sectors } from '../sector-content';
import { SectorPage } from '../sector-page';

const sector = sectors.pharma;
export const metadata: Metadata = createPageMetadata({ title: 'Pharma Access Control, Door Interlocks & Attendance', description: sector.summary, path: '/industries/pharma', image: sectorImage('pharma') });

export default function PharmaPage() {
  return <SectorPage slug="pharma" sector={sector} />;
}
