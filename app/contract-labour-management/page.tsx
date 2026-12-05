import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { StructuredData } from '@/components/structured-data';
import { createPageMetadata } from '@/lib/site';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { SolutionHero, SolutionHeading, SolutionFaq } from '../_components/solution-page-parts';
import s from '../_components/solution-detail.module.css';

const heroImage = '/campaign/product-moments/contract-workforce-v3.png';
const overview = 'SRI CLMS brings contractor records, work orders, employee onboarding, attendance, timesheets and payroll tracking into one workspace for HR, operations and finance teams.';

export const metadata: Metadata = createPageMetadata({
  title: 'SRI CLMS | Contract Labour Management System',
  description: overview,
  path: '/contract-labour-management',
  image: heroImage,
});

const steps = [
  ['Review assignments', 'Find employees by contractor and review their work-order references, assignment dates and working locations.'],
  ['Follow onboarding', 'Open an onboarding record to check verification by category, corrections and activity history.'],
  ['Monitor daily attendance', 'Review missed punches, leave and overtime. Compare planned and actual staffing by shift.'],
  ['Track monthly work', 'Drill down from contractor summaries to employee timesheets, then use payroll, billing and payment dashboards to check pending work.'],
];

const capabilities = [
  ['Contractors & work orders', '/campaign/solutions/sri-clms/contractors-work-orders.webp', 'Review contractor, vendor and establishment records. Work orders show contractor and branch information, status and dates. Employee lists display the associated contractor and work order.'],
  ['Employee records', '/campaign/solutions/sri-clms/employee-records.webp', 'Review employment details, working location and attendance history in the employee record. Separate dashboards show employee lifecycle and offer or joining statuses.'],
  ['Onboarding verification', '/campaign/solutions/sri-clms/onboarding-verification.webp', 'See which records are pending verification, returned for correction, resubmitted or complete. Review category-level verification, document definitions and recorded onboarding activity.'],
  ['Attendance, leave & shifts', '/campaign/solutions/sri-clms/attendance-leave-shifts.webp', 'Review daily attendance, missed punches, late arrivals, early departures, overtime and leave requests. The Planned Shifts view compares planned and actual employee counts by shift and time.'],
  ['Timesheets & adjustments', '/campaign/solutions/sri-clms/timesheets-adjustments.webp', 'Check pending timesheets by contractor and open employee-level records with work-order context. Monthly views show submission, approval, payroll and processing statuses alongside adjustments.'],
  ['Payroll & payments', '/campaign/solutions/sri-clms/payroll-payments.webp', 'Review contractor-level payroll preparation, including pending employees, timesheet adjustments and arrears. Follow payment stages such as pending, initiated, paid or rejected.'],
  ['Billing & reimbursements', '/campaign/solutions/sri-clms/billing-reimbursements.webp', 'Review rate-card, milestone and sourcing invoice areas, along with reimbursements and incentives. Financials groups pending invoices by type and shows processed and outstanding categories.'],
  ['Compliance information', '/campaign/solutions/sri-clms/compliance-information.webp', 'Review missing employee information and document summaries, payroll-related statutory categories, minimum-wage template areas and state-level CLRA applicability reference information.'],
  ['Help desk', '/campaign/solutions/sri-clms/help-desk.webp', 'Find pending, responded, closed and escalated requests. Request records include contractor, employee, target date and escalation information.'],
  ['Analytics', '/campaign/solutions/sri-clms/analytics.webp', 'Compare current, previous-month and previous-year headcounts. View monthly headcount movement in the Employee Dashboard.'],
  ['Reports', '/campaign/solutions/sri-clms/reports.webp', 'Browse reports for contractor records, employees, attendance, leave, timesheets, payroll and finance. The leave-balance summary form supports filters such as period, contractor and cost center.'],
  ['Configuration', '/campaign/solutions/sri-clms/configuration.webp', 'Review user-role templates and how access groups map users to contractors. Configure onboarding document definitions and completion requirements.'],
];

const faqs = [
  ['How are contractors, work orders and employees linked?', 'Work orders display their associated contractor. Employee lists display contractor names and work-order codes and names, so teams can review the assignment alongside the employee record.'],
  ['What can teams review during onboarding?', 'The onboarding dashboard shows overall progress, including verification pending, returned for correction and completed. Individual records show verification categories such as employment, bank information and documents, along with onboarding activity history.'],
  ['How does SRI CLMS support month-end review?', 'The timesheet dashboard separates submission, approval and payroll-pending work. Payroll, billing and payments have their own stage views so teams can check pending work in each area.'],
  ['What operational reports are listed?', 'The report catalog includes contractor and work-order records, employees, attendance and leave, timesheets, payroll, reimbursements and financial activity. The Employee Leave Balance Summary Report has filters for period, contractor and cost center.'],
] as const;

export default function ContractLabourManagementPage() {
  return <main className={s.page}>
    <SiteHeader />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
    <SolutionHero eyebrow="Contract Labour Management System" title="SRI CLMS" description={overview} image={heroImage} alt="Illustration of a supervisor reviewing a contractor roster at an industrial site" action="Request a demo" topic="contract-workforce">
      <div><strong>Contractor, work order and employee records</strong><span>See which contractor and work order are listed for each employee.</span></div>
      <div><strong>Onboarding and daily operations</strong><span>Review verification, attendance, leave and planned versus actual staffing.</span></div>
      <div><strong>Monthly operational review</strong><span>Check pending work across timesheets, payroll, billing and payments.</span></div>
    </SolutionHero>

    <section className={s.section} id="how-it-works">
      <SolutionHeading label="Workforce operations" title="From work orders to monthly review" />
      <ol className={s.steps}>{steps.map(([title, description], index) => <li key={title}><span className={s.number}>0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </section>

    <section className={`${s.section} ${s.tint}`}>
      <SolutionHeading label="Product capabilities" title="What teams can review in SRI CLMS" />
      <div className={`${s.cards} ${s.capabilityGrid}`}>
        {capabilities.map(([title, image, description]) => (
          <article className={`${s.card} ${s.capabilityCard}`} key={title}>
            <div className={s.capabilityImage}>
              <Image src={image} alt="" fill sizes="(max-width: 540px) 90vw, (max-width: 800px) 45vw, (max-width: 1440px) 30vw, 421px" />
            </div>
            <div className={s.capabilityBody}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className={s.section}><SolutionHeading label="Common questions" title="SRI CLMS FAQs" /><SolutionFaq items={faqs} /></section>

    <section className={s.section}>
      <div className={s.cta}>
        <div><h2>See SRI CLMS in a product demo</h2><p>Tell us how your team handles contractor records, onboarding, attendance and month-end review so we can focus on the screens you need.</p></div>
        <Link className={s.primary} href="/contact?solution=contract-workforce#enquiry">Request a demo <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
