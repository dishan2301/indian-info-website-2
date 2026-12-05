import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Clock3, Mail, Minus, Phone, Plus } from 'lucide-react';
import { EnquiryBrief } from '@/components/contact/enquiry-brief';
import { StructuredData } from '@/components/structured-data';
import { sanitizeQueryValue } from '@/lib/security.mjs';
import { absoluteUrl, createPageMetadata } from '@/lib/site';
import { companyProfile, officeMapAddress, officeMapEmbedHref, postalAddressSchema } from '@/lib/company-profile';
import { PageHero } from '../_components/page-hero';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { guideAsset, solutionGuides } from '../solution-guides';
import styles from './contact.module.css';

export const metadata: Metadata = createPageMetadata({ title: 'Solution Consultation in Ahmedabad | Indian Infotech', description: 'Book a demo or request a site-specific quote in Ahmedabad for biometric attendance, HRMS and payroll, access control, visitor or canteen management.', path: '/contact' });

type ContactPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const buyerFaqs = [
  { question: 'How much does a biometric attendance or access-control system cost?', answer: 'Pricing depends on devices, workforce size, locations, entry points, software modules, integrations, installation conditions, training, and support. Share the operating scope for a configuration-based quote.' },
  { question: 'What should I bring to a solution consultation?', answer: 'Share the number of employees, sites and entry points, any existing hardware or software, and the workflow you want to improve. For a canteen project, include meal schedules and payment rules. For controlled entry, bring a door or gate plan.' },
  { question: 'How long does implementation take?', answer: 'The timeline depends on site readiness, hardware quantity, data preparation, policies, integrations, testing, training, and rollout sequence. Indian Infotech confirms a practical timeline after the requirements and site conditions are reviewed.' },
  { question: 'Can Indian Infotech integrate with our existing HR or payroll system?', answer: 'Integration depends on the existing system, available APIs or import and export formats, required fields, synchronization direction, security, and error handling. Bring those details to an engineering review before compatibility is confirmed.' },
] as const;

const consultationGuide = solutionGuides.find((guide) => guide.id === 'consultation');

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const context = [
    sanitizeQueryValue(query.product) && `Product: ${sanitizeQueryValue(query.product)}`,
    sanitizeQueryValue(query.products) && `Product shortlist: ${sanitizeQueryValue(query.products)}`,
    sanitizeQueryValue(query.software) && `Software: ${sanitizeQueryValue(query.software)}`,
    sanitizeQueryValue(query.hrms) && `HRMS module: ${sanitizeQueryValue(query.hrms)}`,
    sanitizeQueryValue(query.solution) && `Solution: ${sanitizeQueryValue(query.solution)}`,
    sanitizeQueryValue(query.solutions) && `Solution modules: ${sanitizeQueryValue(query.solutions)}`,
    sanitizeQueryValue(query.workforce) && `Workforce: ${sanitizeQueryValue(query.workforce)}`,
    sanitizeQueryValue(query.locations) && `Locations: ${sanitizeQueryValue(query.locations)}`,
    sanitizeQueryValue(query.authentication) && `Authentication: ${sanitizeQueryValue(query.authentication)}`,
    sanitizeQueryValue(query.deployment) && `Deployment: ${sanitizeQueryValue(query.deployment)}`,
    sanitizeQueryValue(query.industry) && `Industry: ${sanitizeQueryValue(query.industry)}`,
    sanitizeQueryValue(query.topic) && `Topic: ${sanitizeQueryValue(query.topic)}`,
    sanitizeQueryValue(query.interest) && `Career interest: ${sanitizeQueryValue(query.interest)}`,
    sanitizeQueryValue(query.resource) && `Requested material: ${sanitizeQueryValue(query.resource)}`,
  ].filter(Boolean).join(' · ');
  const localBusinessSchema = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: companyProfile.name,
    url: absoluteUrl('/contact'), telephone: companyProfile.phoneSchema, email: companyProfile.email,
    address: postalAddressSchema,
    areaServed: ['Ahmedabad', 'Gujarat', 'India'],
  };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: buyerFaqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

  return (
    <main className="contact-page">
      <SiteHeader />
      <StructuredData data={localBusinessSchema} />
      <StructuredData data={faqSchema} />
      <PageHero className="page-hero-contact" eyebrow="Contact" title="Book a workplace systems consultation" description="Talk to Indian Infotech in Ahmedabad about attendance, HRMS and payroll, access control, visitor management or canteen operations. Share your site requirements for a demo or quote." marker="II / AHMEDABAD" />

      <section className="contact-details-section" aria-labelledby="contact-details-title">
        <div className="contact-details-heading"><p className="section-kicker">Contact details</p><h2 id="contact-details-title">We are here to help you plan the right system.</h2><p>Talk to our sales team for a new requirement, or contact support when you need help with an existing Indian Infotech product or deployment.</p></div>
        <div className="contact-details-grid">
          <div className="contact-detail-card">
            <span className="contact-detail-icon"><Mail aria-hidden="true" /></span>
            <span>
              <b>Sales enquiries</b>
              <strong><a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a></strong>
              <strong><a href={companyProfile.phoneHref}>{companyProfile.phoneDisplay}</a></strong>
              <small>Product selection, solution planning, and quotations</small>
            </span>
          </div>
          <a className="contact-detail-card" href={`mailto:${companyProfile.supportEmail}`}><span className="contact-detail-icon"><Phone aria-hidden="true" /></span><span><b>Technical support</b><strong>{companyProfile.supportEmail}</strong><small>Product, software, and deployment assistance</small></span></a>
          <div className="contact-detail-card"><span className="contact-detail-icon"><Clock3 aria-hidden="true" /></span><span><b>Working hours</b><strong>Monday to Saturday</strong><small>09:30 AM to 6:30 PM · Sunday closed</small></span></div>
        </div>
        <address className="contact-location-address">
          <a href={companyProfile.mapsHref} target="_blank" rel="noreferrer">{officeMapAddress}</a>
        </address>
        <div className="contact-location-map-large"><iframe title={`Indian Infotech at ${officeMapAddress}`} src={officeMapEmbedHref} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>

      <section className="contact-card-section"><EnquiryBrief initialContext={context} /></section>

      <div className={styles.closing}>
        <section className={styles.faq} aria-labelledby="buyer-faq-title">
          <div className={styles.faqIntro}>
            <p className={styles.kicker}>Buyer FAQ</p>
            <h2 id="buyer-faq-title">What to know before you buy</h2>
            <p>Plan for pricing, rollout timelines, and how a new system will fit your existing tools.</p>
          </div>
          <div className={styles.questions}>
            {buyerFaqs.map((faq, index) => (
              <details key={faq.question} name="buyer-faq" open={index === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className={styles.toggle} aria-hidden="true"><Plus size={18} /><Minus size={18} /></span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {consultationGuide && (
          <section className={styles.guide} aria-labelledby="contact-guide-title">
            <div className={styles.guideCopy}>
              <p className={styles.kicker}><BookOpen size={18} aria-hidden="true" /> Buyer guide</p>
              <h2 id="contact-guide-title">{consultationGuide.title}</h2>
              <p>{consultationGuide.summary}</p>
              <div className={styles.actions}>
                <Link href={consultationGuide.path}>Read the guide</Link>
                <a href="#enquiry">Start an enquiry</a>
              </div>
            </div>
            <div className={styles.guideImage}>
              <Image src={guideAsset(consultationGuide, 'scene')} alt="A workplace team reviewing a floor plan at a factory" fill sizes="(max-width: 760px) 90vw, (max-width: 1400px) 43vw, 590px" />
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
