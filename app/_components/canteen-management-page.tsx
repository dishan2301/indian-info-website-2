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

export function CanteenOperationsPage() {
  const software = softwarePlatforms.find((item) => item.slug === 'canteen-management');
  if (!software) notFound();
  const media = softwareMedia[software.slug];
  const softwareSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: software.name, description: software.summary, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', featureList: software.publishedFacts?.map((fact) => `${fact.label}: ${fact.value}`), url: absoluteUrl('/solutions/canteen-operations'), provider: { '@type': 'Organization', name: 'Indian Infotech', url: absoluteUrl('/') } };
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
    { question: `How does an implementation begin?`, answer: `Start by mapping users, roles, current records, the ${software.workflow[0].toLowerCase()} step, approvals, reports, integrations, training, and support ownership.` },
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
        <div><h2 id="canteen-overview">Employee meals, subsidies and charges in one record</h2><div className={styles.actions}><Link className={styles.button} href="/contact?software=canteen-management">Book a canteen demo <ArrowUpRight size={17} aria-hidden="true" /></Link><a href="#canteen-workflow">See how it works <ArrowDown size={16} aria-hidden="true" /></a></div></div>
        <div>
          <p>At the meal counter, employees verify their identity at a biometric terminal. The system checks which meal they’re entitled to, applies the employer subsidy and records what the employee owes.</p>
          <p>Canteen operators and finance can review consumption by location and reconcile prepaid or postpaid charges, including payroll or ERP deductions where configured.</p>
        </div>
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

    <section className={styles.section} aria-labelledby="spec-title">
      <div className={styles.splitHeading}><h2 id="spec-title">What’s included in the published scope</h2><p>Confirm the software version, terminal models and integration options for your deployment.</p></div>
      <dl className={styles.specs}>{software.publishedFacts?.map(({label, value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className={styles.actions}><a href={`/software/${software.slug}/specification`} download><Download size={17} aria-hidden="true" /> Download the specification summary</a></div>
    </section>

    <section className={`${styles.section} ${styles.faq}`} aria-labelledby="canteen-faq-title">
      <h2 id="canteen-faq-title">Canteen management questions</h2>
      <div>{softwareFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className={styles.mealBand}><div className={`${styles.section} ${styles.end}`}><div><h2>Walk through a meal at your site</h2><p>Bring your site count, meal schedules and payment rules. We’ll use them to focus the demo on your operation.</p></div><Link className={styles.button} href="/contact?software=canteen-management">Book a guided demo <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
  </main><SiteFooter /></>;
}
