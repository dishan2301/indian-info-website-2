import { SolutionGuideLink } from '../../_components/solution-guide-page';
import { readFileSync } from 'node:fs';
import type { Metadata } from 'next';
import Script from 'next/script';
import { EasytimeScript, EasytimeContactScript, EasytimePhoneTourScript } from '../../_components/easytime-script';
import { notFound } from 'next/navigation';
import { solutionProfiles } from '../../content';
import { SiteFooter } from '../../_components/site-footer';
import { SiteHeader } from '../../_components/site-header';
import { EasytimeStyles, scopeEasytimeCss } from '../../_components/easytime-styles';
import { EasytimeSpacing } from '../../_components/easytime-spacing';
import { DoorInterlockPage } from '../../_components/door-interlock-page';
import { VisitorManagementPage } from '../../_components/visitor-management-page';
import { CanteenOperationsPage } from '../../_components/canteen-management-page';
import { createPageMetadata } from '@/lib/site';
import { EasytimeCursorTour } from '../../_components/easytime-cursor-tour';

export function generateStaticParams() { return solutionProfiles.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === 'canteen-operations') return createPageMetadata({ title: 'Biometric Canteen Management System | Easy Canteen', description: 'Manage canteen locations, vendors, menu calendars, pricing rules and pre-orders with Easy Canteen. Configure kiosks, printers and meal-serving rules.', path: '/solutions/canteen-operations', image: '/campaign/core-systems/easy-canteen-desktop-v2.webp' });
  if (slug === 'door-interlock-system') return createPageMetadata({ title: 'Door Interlock System', description: 'Plan a door interlocking system for cleanrooms, airlocks and restricted areas with door-position sensors and one-door-at-a-time release.', path: '/solutions/door-interlock-system', image: '/campaign/core-systems/door-interlock-airlock-touchless.webp' });
  if (slug === 'visitor-management') return createPageMetadata({ title: 'EasyVisit Visitor Management System', description: 'EasyVisit is an on-premises visitor management system for guest registration, host approvals, photo badges, live check-in and checkout, and visitor reports.', path: '/solutions/visitor-management', image: '/campaign/product-moments/visitor-management-v2.png' });
  return slug === 'attendance-automation' ? createPageMetadata({ title: 'Biometric Attendance Software | EasyTime Online', description: 'Automate employee time and attendance with EasyTime Online. Connect biometric punches, shift review, attendance approvals, reports and payroll inputs.', path: '/solutions/attendance-automation', image: '/campaign/solutions/attendance-desktop-v2.webp' }) : {};
}

const easyTimeStyles = ['styles.css', 'partner-logos.css', 'company-marks.css', 'pricing-experience.css', 'logo-rail-polish.css', 'testimonial-readability.css', 'partner-motion.css', 'testimonial-columns.css', 'real-dashboard-preview.css', 'brand-logo.css', 'phone-tour.css', 'landing-content.css', 'how-steps.css', 'benefit-outcomes.css', 'client-logo-hover.css', 'billing-celebration.css', 'pricing-redesign.css', 'billing-celebration-boost.css', 'comparison-redesign.css', 'hero-word-cycle.css', 'contact-form.css', 'contact-orbit.css', 'saas-showcase.css', 'saas-fix.css', 'easytime-workspace.css', 'faq-readability.css', 'section-atmosphere.css', 'responsive-fixes.css'];

function easyTimeBody() {
  const html = readFileSync(`${process.cwd()}/public/easytime/index.html`, 'utf8');
  return (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? '')
    .replace(/<div class="loading-screen"[\s\S]*?<\/div>\s*<header class="nav"[\s\S]*?<\/header>/i, '')
    .replace(/<section[^>]*id="pricing"[\s\S]*?<\/section>/i, '')
    .replace(/<footer class="site-footer">[\s\S]*?<\/footer>/i, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<link[^>]*rel="stylesheet"[^>]*>/gi, '')
    .replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, css: string) => `<style>${scopeEasytimeCss(css)}</style>`);
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === 'canteen-operations') return <CanteenOperationsPage />;
  if (slug === 'door-interlock-system') return <DoorInterlockPage />;
  if (slug === 'visitor-management') return <VisitorManagementPage />;
  if (slug !== 'attendance-automation') notFound();
  return <>
    <base href="/easytime/" />
    <SiteHeader />
    <EasytimeStyles files={easyTimeStyles} />
    <div className="easytime-page" dangerouslySetInnerHTML={{ __html: easyTimeBody() }} />
    <EasytimeSpacing />
    <EasytimeCursorTour />
    <Script src="/easytime/hero-word-cycle.js" strategy="afterInteractive" />
    <EasytimeContactScript />
    <EasytimeScript />
    <EasytimePhoneTourScript />
    <SolutionGuideLink id="attendance" />
    <SiteFooter />
  </>;
}
