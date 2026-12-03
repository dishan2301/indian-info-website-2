import { SolutionGuideLink } from '../../_components/solution-guide-page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { solutionProfiles } from '../../content';
import { EasytimePage } from '../../_components/easytime-page';
import { DoorInterlockPage } from '../../_components/door-interlock-page';
import { VisitorManagementPage } from '../../_components/visitor-management-page';
import { CanteenOperationsPage } from '../../_components/canteen-management-page';
import { HeximediaPage } from '../../_components/heximedia-page';
import { heximedia } from '../../heximedia-content';
import { createPageMetadata } from '@/lib/site';

export function generateStaticParams() { return solutionProfiles.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === heximedia.slug) return createPageMetadata({ ...heximedia.metadata, path: heximedia.path });
  if (slug === 'canteen-operations') return createPageMetadata({ title: 'Easy Canteen | Biometric Canteen Management System', description: 'Manage canteen locations, vendors, menu calendars, pricing rules and pre-orders with Easy Canteen. Configure kiosks, printers and meal-serving rules.', path: '/solutions/canteen-operations', image: '/campaign/core-systems/easy-canteen-desktop-v2.webp' });
  if (slug === 'door-interlock-system') return createPageMetadata({ title: 'Door Interlock System', description: 'Plan a door interlocking system for cleanrooms, airlocks and restricted areas with door-position sensors and one-door-at-a-time release.', path: '/solutions/door-interlock-system', image: '/campaign/core-systems/door-interlock-airlock-touchless.webp' });
  if (slug === 'visitor-management') return createPageMetadata({ title: 'EasyVisit Visitor Management System', description: 'Schedule new and repeat visits, review pending requests, and track daily check-ins, checkouts and visit history with EasyVisit visitor management.', path: '/solutions/visitor-management', image: '/campaign/product-moments/visitor-management-v2.png' });
  return slug === 'attendance-automation' ? createPageMetadata({ title: 'Biometric Attendance Software | EasyTime Online', description: 'Automate employee time and attendance with EasyTime Online. Connect biometric punches, shift review, attendance approvals, reports and payroll inputs.', path: '/solutions/attendance-automation', image: '/campaign/solutions/attendance-desktop-v2.webp' }) : {};
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === heximedia.slug) return <HeximediaPage />;
  if (slug === 'canteen-operations') return <CanteenOperationsPage />;
  if (slug === 'door-interlock-system') return <DoorInterlockPage />;
  if (slug === 'visitor-management') return <VisitorManagementPage />;
  if (slug !== 'attendance-automation') notFound();
  return <EasytimePage slug="index"><SolutionGuideLink id="attendance" /></EasytimePage>;
}
