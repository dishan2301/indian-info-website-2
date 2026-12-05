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

const canteenImages = '/campaign/solutions/canteen';

const employeeSteps = [
  { image: 'view-menu', title: 'Check the menu', description: 'See what the canteen is serving. Place a pre-order if your site offers one.' },
  { image: 'verify-identity', title: 'Identify at the counter', description: 'Use the configured biometric terminal to identify yourself when you arrive.' },
  { image: 'collect-meal', title: 'Collect your meal', description: 'The counter checks the current serving window and your meal eligibility before serving.' },
  { image: 'record-charge', title: 'Record the charge', description: 'The meal is recorded against your prepaid balance or added to your postpaid charges, according to site policy.' },
];

const adminSteps = [
  { image: 'set-up-sites', title: 'Set up sites and people', description: 'Add locations, companies, departments, employees and guests. Assign a vendor to each canteen.' },
  { image: 'plan-menus', title: 'Plan menus and pre-orders', description: 'Build meals from individual items and schedule them around closures, holidays and pre-order windows.' },
  { image: 'set-serving-rules', title: 'Set meal and serving rules', description: 'Define prices, subsidies, eligibility, serving times and order flows for each site.' },
  { image: 'prepare-counters', title: 'Prepare the counters', description: 'Configure the terminal, kiosk, display and printer records. Use DMS sync as applicable to the setup.' },
  { image: 'review-activity', title: 'Review meal activity', description: 'Use Accounts and Reports to review transactions. Set roles and approval flows for the people responsible.' },
  { image: 'reconcile-charges', title: 'Reconcile with finance', description: 'Compare recorded meals and charges with the caterer. Confirm the payroll or ERP export where configured.' },
];

function CanteenWorkflow({ title, steps, variant }: {
  title: string;
  steps: typeof employeeSteps;
  variant: 'employee' | 'admin';
}) {
  return <div className={styles.canteenWorkflow}>
    <h3>{title}</h3>
    <ol className={styles.canteenSteps} data-variant={variant} role="list">
      {steps.map(({ image, title, description }, index) => (
        <li key={image}>
          <div className={styles.canteenStepImage}>
            <Image src={`${canteenImages}/${image}.webp`} alt="" fill sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 900px) 46vw, 390px" />
            <span aria-hidden="true">{index + 1}</span>
          </div>
          <div className={styles.canteenStepCopy}><h4>{title}</h4><p>{description}</p></div>
        </li>
      ))}
    </ol>
  </div>;
}

export function CanteenOperationsPage() {
  const software = softwarePlatforms.find((item) => item.slug === 'canteen-management');
  if (!software) notFound();
  const media = softwareMedia[software.slug];
  const softwareSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: software.name, description: 'Canteen management software for organising locations, vendors, menus, pricing, serving rules, pre-order schedules and counter equipment.', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', featureList: canteenFeatures.map(feature => feature.title), url: absoluteUrl('/solutions/canteen-operations'), provider: { '@type': 'Organization', name: 'Indian Infotech', url: absoluteUrl('/') } };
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
      <Image src={media.image} alt={media.alt} fill sizes="100vw" loading="eager" fetchPriority="high" />
      <div className={styles.canteenBannerCopy}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/solutions">Solutions</Link><span>/</span><span aria-current="page">{software.name}</span></nav>
        <h1 id="canteen-title">{software.name}</h1>
      </div>
    </section>

    <section className={styles.canteenIntro} aria-labelledby="canteen-overview">
      <div className={`${styles.section} ${styles.mealLayout}`}>
        <div><h2 id="canteen-overview">Easy Canteen for multi-site meal service</h2><div className={styles.actions}><Link className={styles.button} href="/contact?software=canteen-management#enquiry">Book a canteen demo <ArrowUpRight size={17} aria-hidden="true" /></Link><a href="#canteen-workflow">See how it works <ArrowDown size={16} aria-hidden="true" /></a></div></div>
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
      <Image
        className={styles.canteenOverviewImage}
        src={`${canteenImages}/operations-overview.webp`}
        alt="Illustration of a workplace canteen showing the admin workstation, biometric terminal, serving counter, point of sale and dining area."
        width={1280}
        height={720}
        sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 1100px) calc(100vw - 48px), 1040px"
      />
      <div className={styles.columns}>
        {canteenFeatures.map(({ title, description }) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>

    <section className={styles.section} id="canteen-workflow" aria-labelledby="meal-title">
      <div className={styles.splitHeading}>
        <h2 id="meal-title">From menu planning to meal reconciliation</h2>
        <p>See how employees can collect a meal and how admins plan service, manage the counter and reconcile charges.</p>
      </div>
      <CanteenWorkflow title="Employee meal workflow" steps={employeeSteps} variant="employee" />
      <CanteenWorkflow title="Admin and canteen operator workflow" steps={adminSteps} variant="admin" />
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

    <section className={styles.mealBand}><div className={`${styles.section} ${styles.end}`}><div><h2>Walk through a meal at your site</h2><p>Bring your canteen locations, vendor setup, menu calendar and service rules. We’ll walk through how your team would configure them in Easy Canteen.</p></div><Link className={styles.button} href="/contact?software=canteen-management#enquiry">Book a guided demo <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
  <SolutionGuideLink id="canteen" />
    </main><SiteFooter /></>;
}
