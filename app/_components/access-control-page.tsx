import { SolutionGuideLink } from './solution-guide-page';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Fingerprint, KeyRound, ListChecks, ShieldCheck } from 'lucide-react';
import { products } from '../content';
import type { SeoLandingPage } from '../seo-landing-content';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import styles from './workplace-product.module.css';

const steps = [
  { title: 'Present a credential', text: 'Use a compatible face, fingerprint or card reader at the entrance.', icon: Fingerprint },
  { title: 'Check the rule', text: 'The controller checks whether that person may enter this door at this time.', icon: ShieldCheck },
  { title: 'Release the door', text: 'The lock releases for approved entry. An unapproved request stays locked during normal operation.', icon: KeyRound },
  { title: 'Review the event', text: 'Check entry records and review exceptions with the security team.', icon: ListChecks },
];

const hardware = [
  { slug: 'ai-35', use: 'Face recognition terminal' },
  { slug: 'i-18', use: 'Door access reader' },
  { slug: 'em-lock-600lbs', use: 'Electromagnetic door lock' },
];

export function AccessControlPage({ page }: { page: SeoLandingPage }) {
  return <><SiteHeader /><main className={styles.page}>
    <section className={styles.accessHero} aria-labelledby="access-title">
      <div className={styles.heroCopy}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/solutions">Solutions</Link><span>/</span><span aria-current="page">Access control</span></nav>
        <h1 id="access-title">Biometric access control for your workplace</h1>
        <p>Decide who can open each door, which areas they can enter and when. Connect compatible readers, locks and controllers so every entry follows your site’s rules.</p>
        <p><strong>21 CFR Part 11 compliance and VMS integration</strong></p>
        <div className={styles.actions}><Link className={styles.button} href="/contact?solution=access-control-system#enquiry">Plan your access system <ArrowUpRight size={17} aria-hidden="true" /></Link><a href="#access-workflow">See how it works <ArrowDown size={16} aria-hidden="true" /></a></div>
      </div>
      <figure className={styles.accessImage}>
        <Image src="/generated/routes/solution-physical-access-control.webp" alt="An employee presents a credential at a controlled workplace entrance" fill sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1280px) 48vw, 610px" loading="eager" fetchPriority="high" />
        <figcaption>Credential check at a controlled lobby entrance</figcaption>
      </figure>
    </section>

    <section className={styles.section} id="access-workflow" aria-labelledby="access-workflow-title">
      <h2 id="access-workflow-title">What happens when someone tries to enter?</h2>
      <ol className={styles.flow} role="list">{steps.map(({ title, text, icon: Icon }) => <li key={title}><Icon size={25} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section className={styles.accessBand} aria-labelledby="access-zones-title">
      <div className={styles.section}>
        <div className={styles.splitHeading}><h2 id="access-zones-title">Give each entrance its own rules</h2><p>Start with who uses the entrance and when. Then choose hardware that fits the door, traffic and site safety requirements.</p></div>
        <div className={styles.columns}>
          <article><h3>Office and reception</h3><p>Give employees access during their work hours. Send visitors through host approval and reception before they enter controlled areas.</p><Link href="/solutions/visitor-management">Explore visitor management ↗</Link></article>
          <article><h3>Factory and warehouse</h3><p>Set permissions by shift and work area. At busy gates, check whether a reader will be paired with a turnstile or barrier.</p><Link href="/entrance-control-system">Plan factory and vehicle gates ↗</Link></article>
          <article><h3>Cleanrooms and labs</h3><p>Limit access to authorised staff. Where two connected doors must open in sequence, review a door interlock during site design.</p><Link href="/solutions/door-interlock-system">Explore door interlocks ↗</Link></article>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="access-devices-title">
      <div className={styles.splitHeading}><h2 id="access-devices-title">Choose the hardware for each door</h2><p>These are catalogue examples. Confirm power, wiring, reader outputs, lock mounting, exit hardware and controller compatibility for your site.</p></div>
      <div className={styles.columns}>{hardware.map(({ slug, use }) => {
        const product = products.find(item => item.slug === slug);
        if (!product?.image) return null;
        return <Link className={styles.product} href={`/products/${slug}`} key={slug}><div><Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 82vw, 28vw" /></div><h3>{product.name} <ArrowUpRight size={18} aria-hidden="true" /></h3><p>{use}</p></Link>;
      })}</div>
    </section>

    <section className={`${styles.section} ${styles.faq}`} aria-labelledby="access-faq-title">
      <h2 id="access-faq-title">Access control questions</h2>
      <div>{page.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className={styles.accessBand}><div className={`${styles.section} ${styles.end}`}><div><h2>Bring your door and gate plan</h2><p>Share entry points, user groups, working hours and existing equipment so we can scope the system.</p></div><Link className={styles.button} href="/contact?solution=access-control-system#enquiry">Request a site consultation <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
  <SolutionGuideLink id="access" />
    </main><SiteFooter /></>;
}
