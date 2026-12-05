import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/site';
import { PageHero } from '../_components/page-hero';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { RouteCardGrid } from '../_components/enterprise-route';
import { MotionReveal } from '../_components/motion-reveal';
import { solutionGuides } from '../solution-guides';
import { solutionProfiles } from '../content';
import { solutionMedia } from '../route-media';
import styles from '../discovery-pages.module.css';

export const metadata: Metadata = createPageMetadata({ title: 'Workforce, Access & Workplace Solutions', description: 'Explore workforce, biometric attendance, access, entrance, visitor, and canteen operating solutions.', path: '/solutions' });

const solutionCards = solutionProfiles
  .filter((item) => item.slug !== 'multi-location-attendance')
  .map((item) => ({
    title: item.name,
    description: item.summary,
    href: item.slug === 'physical-access-control' ? '/access-control-system'
      : item.slug === 'entrance-management' ? '/entrance-control-system'
      : `/solutions/${item.slug}`,
    eyebrow: 'Explore this need',
    image: solutionMedia[item.slug]?.desktop,
    imageAlt: solutionMedia[item.slug]?.alt,
  }));

export default function SolutionsPage() {
  return <main className={styles.page}><SiteHeader /><PageHero eyebrow="Solutions" title="Start with the operating problem, then connect the right system." description="Explore practical ways to manage attendance, visitors, workplace access, and daily operations. Each solution connects people, equipment, and software around a real task." marker="II / SOLUTIONS" />
    <section className="section"><div className="section-heading split-heading"><div><p className="section-kicker">Find a starting point</p><h2>What do you need to make easier?</h2></div><p>Pick the job you want to solve. We will help confirm which devices and software fit your site.</p></div><MotionReveal><RouteCardGrid cards={[
      { title: 'SRI CLMS', description: 'Contract Labour Management System for contractor records, work orders, onboarding, attendance, timesheets, and payroll tracking.', href: '/contract-labour-management', eyebrow: 'Workforce operations', image: '/campaign/product-moments/contract-workforce-v3.png', imageAlt: 'Illustration of a supervisor reviewing a contractor roster at an industrial site' },
      ...solutionCards,
      { title: 'HR & Payroll Software', description: 'Manage employee records, attendance, leave, payroll and employee self-service in one cloud HRMS.', href: '/hrms-payroll', eyebrow: 'Workforce operations' },
      { title: 'Solution Consultation', description: 'Share your sites, devices and workflow with Indian Infotech in Ahmedabad for a guided demo or scoped quote.', href: '/contact#enquiry', eyebrow: 'Workplace services' },
    ]} /></MotionReveal></section>
    <section className="section" id="buyer-guides" aria-labelledby="buyer-guides-title">
      <div className="section-heading"><h2 id="buyer-guides-title">Buyer guides</h2><p>Follow a workplace workflow and see what to check before choosing a system.</p></div>
      {(['Workforce operations', 'Physical access', 'Workplace services'] as const).map(group => <div key={group} className="seo-related">
        <h3>{group}</h3><div className="route-link-list">{solutionGuides.filter(guide => guide.group === group).map(guide => <Link key={guide.id} href={guide.path}>{guide.title}<span aria-hidden="true">↗</span></Link>)}</div>
      </div>)}
    </section>
    <section className="route-feature-band"><div><p className="section-kicker light">Need a recommendation?</p><h2>Build a system around your people, locations, and entry conditions.</h2><p>Use the guided brief to share your context with a solution engineer.</p></div><Link className="button button-primary" href="/solution-builder">Build your solution <span aria-hidden="true">↗</span></Link></section>
    <SiteFooter /></main>;
}
