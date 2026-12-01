import { SolutionGuideLink } from './solution-guide-page';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { notFound } from 'next/navigation';
import { StructuredData } from '@/components/structured-data';
import { absoluteUrl } from '@/lib/site';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { softwarePlatforms } from '../content';
import { softwareMedia } from '../route-media';
import styles from './workplace-product.module.css';

const canteenFeatures = [
  { title: 'Locations, companies and departments', description: 'Create location and company records, organise teams by department and sub-department, and export the location list.' },
  { title: 'Employees, guests and vendors', description: 'Keep separate records for employees, guests and vendors. Use categories, sub-categories and guest categories to organise them, and associate each canteen with its vendor.' },
  { title: 'Menus and pre-order schedules', description: 'Define meals and individual items. Use menu calendars, weekly closures and holidays to plan when meals are available, and configure pre-order schedules.' },
  { title: 'Pricing, timing and serving rules', description: 'Set meal prices, define when service is available, and configure serving rules and order flows for each operation.' },
  { title: 'Counter equipment and DMS sync', description: 'Manage records for machines, kiosks, displays and printers. Easy Canteen also provides a DMS sync action for canteen data.' },
  { title: 'Roles, approvals and reporting', description: 'Manage user roles, data policies and approval flows in Admin. Use Accounts and Reports to review operations.' },
];

export function CanteenOperationsPage() {
  const software = softwarePlatforms.find((item) => item.slug === 'canteen-management');
  if (!software) notFound();
  const media = softwareMedia[software.slug];
  const softwareSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Easy Canteen', description: 'Canteen management software for organising locations, vendors, menus, pricing, serving rules, pre-order schedules and counter equipment.', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', featureList: canteenFeatures.map(feature => feature.title), url: absoluteUrl('/solutions/canteen-operations'), provider: { '@type': 'Organization', name: 'Indian Infotech', url: absoluteUrl('/') } };
  const workflowDetails = [
    'The employee verifies their identity at the configured biometric terminal.',
    'Check the meal period and the employee’s eligibility under the approved meal and subsidy rules.',
    'Record the meal against the selected prepaid or postpaid workflow.',
    'Review consumption reports and check totals with the canteen operator and finance. Confirm any payroll or ERP export separately.',
  ];
  const softwareFaqs = [
    { question: 'How does a biometric canteen management system work?', answer: 'The employee identifies at a biometric terminal. The system checks which meal they can claim, records the transaction and gives canteen staff consumption records to reconcile.' },
    { question: 'Can we use prepaid or postpaid meal payments?', answer: 'The published scope includes both prepaid and postpaid transactions. Confirm the selected payment mode, meal rules and subsidy setup for your locations.' },
    { question: 'Can meal charges be deducted through payroll or ERP?', answer: 'Payroll or ERP deductions are in the published integration scope. Confirm the software version, supported data exchange and reconciliation process before rollout.' },
    { question: `Can ${software.name} connect with existing systems?`, answer: 'Integration depends on the approved data flow, product version, devices, APIs or exports, security requirements, and connected system. These are confirmed during solution design.' },
    { question: `Can ${software.name} support multiple locations?`, answer: 'Location scope depends on the selected software, configuration, connectivity, roles, and rollout plan. Bring the required site structure to the guided demo.' },
    { question: 'Can we set different menus and service times for our canteen?', answer: 'Easy Canteen includes meal and item setup, menu calendars, timing and serving rules, weekly closures, holidays and pre-order schedules.' },
    { question: 'Can we configure users and approvals?', answer: 'The Admin area includes roles, data policies, approval flows and approvals. During setup, decide who can maintain canteen data and who approves changes or requests.' },
  ];
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: softwareFaqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

  return <><SiteHeader /><main className={`${styles.page} ${styles.canteen}`}>
    <StructuredData data={softwareSchema} />
    <StructuredData data={faqSchema} />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Solutions', item: absoluteUrl('/solutions') },
      { '@type': 'ListItem', position: 2, name: software.name, item: absoluteUrl('/solutions/canteen-operations') },
    ] }} />
    <section className={styles.canteenHero} aria-labelledby="canteen-title">
      <Image src={media.image} alt={media.alt} fill sizes="100vw" fetchPriority="high" />
      <div className={styles.canteenBannerCopy}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/solutions">Solutions</Link><span>/</span><span aria-current="page">Canteen operations</span></nav>
        <h1 id="canteen-title">Canteen Management System</h1>
      </div>
    </section>

    <section className={styles.canteenIntro} aria-labelledby="canteen-overview">
      <div className={`${styles.section} ${styles.mealLayout}`}>
        <div><h2 id="canteen-overview">Easy Canteen for multi-site meal service</h2><div className={styles.actions}><Link className={styles.button} href="/contact?software=canteen-management">Book a canteen demo <ArrowUpRight size={17} aria-hidden="true" /></Link><a href="#canteen-workflow">See how it works <ArrowDown size={16} aria-hidden="true" /></a></div></div>
        <div>
          <p>Set up your locations, companies and caterers in Easy Canteen. Build menus from meals and items, then decide when each counter serves, what it charges and how orders flow.</p>
          <p>Canteen teams can manage kiosks, displays and printers alongside their menus and service rules. Finance can review meal consumption and reconcile charges through the configured payment workflow.</p>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="canteen-features">
      <div className={styles.splitHeading}>
        <h2 id="canteen-features">What you can manage in Easy Canteen</h2>
        <p>Set up the canteen and the people it serves, then organise menus, orders and the equipment at each counter.</p>
      </div>
      <div className={styles.columns}>
        {canteenFeatures.map(({ title, description }) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>

    <section className={styles.section} id="canteen-workflow" aria-labelledby="meal-title">
      <div className={styles.splitHeading}><h2 id="meal-title">From the lunch counter to the monthly report</h2><p>A typical shift lunch starts with an employee check and ends with a meal record the caterer and finance team can review.</p></div>
      <ol className={styles.flow} role="list">{software.workflow.map((step, index) => <li key={step}><span className={styles.stepNumber} aria-hidden="true">{index + 1}</span><h3>{step}</h3><p>{workflowDetails[index]}</p></li>)}</ol>
    </section>

    <section className={styles.mealBand} aria-labelledby="meal-policy-title"><div className={`${styles.section} ${styles.mealLayout}`}>
      <div>
        <h2 id="meal-policy-title">Meal entitlements and payment options</h2>
        <p>Set meal eligibility and employer subsidies by employee group, meal period or site. Choose how to collect the employee’s share.</p>
      </div>
      <dl className={styles.mealRules}>
        <div><dt>Prepaid</dt><dd>Deduct each meal charge from the employee’s prepaid balance at the counter.</dd></div>
        <div><dt>Postpaid</dt><dd>Accumulate employee meal charges for review at the end of the billing period.</dd></div>
        <div><dt>Payroll and ERP reconciliation</dt><dd>Compare employee charges and employer subsidies with the caterer’s consumption report. Confirm the export format and approval steps before configuring deductions.</dd></div>
      </dl>
    </div></section>

    <section className={styles.section} aria-labelledby="canteen-why-title">
      <div className={styles.splitHeading}>
        <h2 id="canteen-why-title">Why choose Easy Canteen by Indian Infotech?</h2>
        <p>Compare canteen systems using one real shift. Ask how each system handles the menu, the serving window, the counter equipment and the final meal charges.</p>
      </div>
      <div className={styles.columns}>
        <article><h3>Run multiple canteens with local rules</h3><p>Manage sites, companies and vendors in one system. Use menu calendars, holidays and serving rules to plan how each canteen operates.</p></article>
        <article><h3>Connect planning with counter operations</h3><p>Set up meals, items, pre-order schedules and order flows alongside the kiosks, displays and printers your team uses at the counter.</p></article>
        <article><h3>Give operations and finance a review process</h3><p>Set roles and approval flows for your team. Review meal activity and charges before reconciling with the caterer or preparing deductions for a configured payroll or ERP workflow.</p></article>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="spec-title">
      <div className={styles.splitHeading}><h2 id="spec-title">What’s included in the published scope</h2><p>Confirm the software version, terminal models and integration options for your deployment.</p></div>
      <dl className={styles.specs}>{software.publishedFacts?.map(({label, value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className={styles.actions}><a href={`/software/${software.slug}/specification`} download><Download size={17} aria-hidden="true" /> Download the specification summary</a></div>
    </section>

    <section className={`${styles.section} ${styles.faq}`} aria-labelledby="canteen-faq-title">
      <h2 id="canteen-faq-title">Canteen management questions</h2>
      <div>{softwareFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className={styles.mealBand}><div className={`${styles.section} ${styles.end}`}><div><h2>Walk through a meal at your site</h2><p>Bring your canteen locations, vendor setup, menu calendar and service rules. We’ll walk through how your team would configure them in Easy Canteen.</p></div><Link className={styles.button} href="/contact?software=canteen-management">Book a guided demo <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
  <SolutionGuideLink id="canteen" />
    </main><SiteFooter /></>;
}
