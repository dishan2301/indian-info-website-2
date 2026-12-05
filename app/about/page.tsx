import type { Metadata } from 'next';
import Link from 'next/link';
import { DoorClosed, Factory, Fingerprint, UsersRound } from 'lucide-react';
import { createPageMetadata } from '@/lib/site';
import { PageHero } from '../_components/page-hero';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { companyFacts } from '../content';
import styles from './about.module.css';

export const metadata: Metadata = createPageMetadata({ title: 'About Indian Infotech', description: 'Founded in Ahmedabad in 2011, Indian Infotech develops HRMS, biometric attendance, access control, and clean-room systems.', path: '/about-us' });

const strengths = [
  { Icon: UsersRound, title: 'Comprehensive HRMS solutions', description: 'Bring employee records, leave, shifts, and payroll into one workflow.', href: '/hrms-payroll' },
  { Icon: DoorClosed, title: 'Robust access control systems', description: 'Set permissions by role, zone, or schedule and review access events when needed.', href: '/access-control-system' },
  { Icon: Fingerprint, title: 'Advanced biometric integrations', description: 'Connect biometric terminals to attendance software so verified punches can feed time and payroll records.', href: '/biometric-attendance-system' },
  { Icon: Factory, title: 'Tailored industry applications', description: 'Match the system to your site, from factory shifts and entry gates to controlled pharmaceutical spaces.', href: '/industries' },
] as const;

const expertise = [
  { Icon: UsersRound, title: 'HRMS & time office', description: 'Give employees access to HR tools and attendance information. Real-time records help teams manage time-office work and make better workforce decisions.' },
  { Icon: Fingerprint, title: 'Biometrics & access control', description: 'Use biometric verification to record attendance and control who can enter secure areas across corporate offices and industrial facilities.' },
  { Icon: DoorClosed, title: 'Cleanrooms & door interlocks', description: 'Control entry in pharmaceutical cleanrooms and other sensitive environments with door interlock systems tailored to site requirements and safety standards.' },
] as const;

export default function AboutPage() {
  return <main>
    <SiteHeader />
    <PageHero eyebrow="About us" title="Inventing Tomorrow’s Indian Infotech Today" description="Founded in 2011, Indian Infotech has established itself as a prominent leader in Human Resource Management Systems and access control technologies." marker="II / SINCE 2011" />

    <section className={styles.origin} aria-labelledby="about-origin-title">
      <div className={styles.originInner}>
        <div>
          <p className="section-kicker">Indian Infotech</p>
          <h2 id="about-origin-title">Workplace technology built around your operations</h2>
        </div>
        <div className={styles.storyCopy}>
          <p>Since 2011, we’ve built HRMS, office automation, and access control systems that help organizations manage attendance and secure their facilities.</p>
          <p>We work with corporate and industrial teams to understand how each site operates, then tailor the system to their daily workflows.</p>
        </div>
      </div>
    </section>

    <section className="about-direction-grid" aria-label="Indian Infotech mission and vision">
      <article id="mission"><p className="section-kicker">Our mission</p><h2>Operational efficiency with resilient security.</h2><p>We&apos;re committed to crafting intuitive solutions that empower businesses to enhance operational efficiencies, fortify their security infrastructures, and embrace digital transformation with resilience and agility.</p></article>
      <article id="vision"><p className="section-kicker">Our vision</p><h2>Scalable systems for a global clientele.</h2><p>We aim to set new industry benchmarks, delivering bespoke, scalable solutions that resonate with the evolving needs of a global clientele, driving progress through customer-centric innovation.</p></article>
    </section>

    <section className={styles.expertise} aria-labelledby="about-expertise-title">
      <div className={styles.expertiseInner}>
        <p className="section-kicker">Our expertise</p>
        <h2 id="about-expertise-title">From the time office to the cleanroom</h2>
        <div className={styles.expertiseGrid}>
          {expertise.map(({ Icon, title, description }) => (
            <article className={styles.expertiseCard} key={title}>
              <span className={styles.cardIcon}><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className={styles.facts} aria-label="Company facts">
      <ul className={styles.factGrid} role="list">
        {companyFacts.map((fact) => (
          <li key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></li>
        ))}
      </ul>
    </section>

    <section className="company-roadmap" aria-labelledby="company-timeline-title">
      <div className="section-heading split-heading"><div><p className="section-kicker">Company timeline</p><h2 id="company-timeline-title">From time-office systems to connected workplaces.</h2></div><p>Every workplace has a point where manual follow-ups, uncertain entry, and scattered data begin to slow people down. Our road began by solving that work—then grew with the needs around it.</p></div>
      <div className="roadmap-track" aria-label="Indian Infotech's journey from 2011 to today's connected workplace systems">
        <span className="roadmap-line" aria-hidden="true"><i /></span>
        <ol className="roadmap-stops">
          <li><span className="roadmap-year">2011</span><div><p>Built for the daily time-office challenge.</p><h3>Indian Infotech begins in Ahmedabad.</h3><span>Founded as a partnership, focused on HRMS, office automation, access control, and clean-room door-interlock systems.</span></div></li>
          <li><span className="roadmap-year">Today</span><div><p>One connected view of work and access.</p><h3>Systems that help operations move with confidence.</h3><span>Attendance, HRMS, payroll, access, entrance, visitor, canteen, media, and industrial AI systems come together around your workflow.</span></div></li>
          <li className="roadmap-destination"><span className="roadmap-year">Next</span><div><p>Your practical next step.</p><h3>Bring the operational friction you are facing.</h3><span>Share your people, locations, entry points, and process. We’ll help map a solution that makes the next day of work clearer.</span><Link href="/solution-builder" className="roadmap-link">Map your workplace <span aria-hidden="true">↗</span></Link></div></li>
        </ol>
      </div>
      <p className="roadmap-proof-note">Built on verified company information: founded in 2011 · IT services and consulting · 51–200 employees · partnership firm.</p>
    </section>

    <section className={styles.strengths} aria-labelledby="about-strengths-title">
      <div className={styles.strengthsInner}>
        <div>
          <p className="section-kicker">Why Indian Infotech</p>
          <h2 id="about-strengths-title">Systems that fit your site</h2>
        </div>
        <div className={styles.strengthGrid}>
          {strengths.map(({ Icon, title, description, href }) => (
            <Link className={styles.strengthCard} href={href} key={href}>
              <span className={styles.cardIcon}><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="decision-band"><div><p className="section-kicker light">Need help?</p><h2>Take the Next Step with Indian Infotech.</h2></div><Link className="button button-primary" href="/contact#enquiry">Contact us now <span aria-hidden="true">↗</span></Link></section>
    <SiteFooter />
  </main>;
}
