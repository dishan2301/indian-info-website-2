import { SolutionGuideLink } from './solution-guide-page';
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import styles from './visitor-management.module.css';
import overview from './visitor-overview.module.css';

const steps = [
  ['Prepare an appointment', 'For a new visitor, open Send invitations. For a returning visitor, expand their record in All Visitor and choose NEW APPOINTMENT to reuse their name and email. Enter the host, visit date, time and purpose.', 'Add Appointment'],
  ['Review pending requests', 'Open Visitor → Pending Request in the employee view to see visits awaiting review. Use All Visitor Request to look up past requests and their recorded status.', 'Pending Request'],
  ['Follow the day’s arrivals and departures', 'Filter the overview by date and check the Visitor Pending, Visitor Check In and Visitor Check Out sections. Visit records show check-in and checkout times.', 'Dashboard Overview'],
  ['Look up a visit after it ends', 'In Report Management, filter by date, department or visitor type. Review who the visitor met, their location and the recorded arrival and departure times.', 'Report Management'],
] as const;

const industries = [
  ['corporate', 'Corporate offices', 'Prepare appointments for interview candidates and clients, and find their previous visits when they return.'],
  ['manufacturing', 'Manufacturing plants', 'Include vehicle details for vendor and maintenance appointments and prepare safety training for contractors.'],
  ['pharma', 'Pharma & research', 'Associate auditor and service visits with the department and location they’re visiting.'],
  ['education', 'Schools & campuses', 'Coordinate parent, guest and supplier visits with the office or department they are meeting.'],
  ['healthcare', 'Hospitals & healthcare', 'Record the department and employee for vendor and administrative visits.'],
  ['logistics', 'Warehouses & logistics', 'Record vehicle details for supplier appointments and prepare repeat visits from the visitor directory.'],
] as const;

const capabilities = [
  ['New and repeat appointments', 'Give hosts a place to prepare visits before guests arrive.', ['Use Send invitations to open the appointment form for a new visitor.', 'Start a return visit from an existing record in All Visitor with NEW APPOINTMENT.']],
  ['Visitor details and documents', 'Capture the details that help staff identify a visit.', ['Record the purpose, visitor type and location. Add vehicle details or information about other guests when needed.', 'Attach a Profile Image or ID Card file. Admins can set whether an ID card is mandatory.']],
  ['Request review and daily overview', 'See requests waiting for review alongside the day’s arrivals and departures.', ['Employees can open Pending Request to review visits.', 'The dashboard shows Appointments, Pending Request, Total Check In and Total Check Out, with a date filter and a Today shortcut.']],
  ['Visit history and reporting', 'Find a visit by department or review visitor activity for a date.', ['Search the visit history or filter Report Management by date, department and visitor type.', 'Reports list the person visited, department, location, and check-in and checkout times. CSV export is available in the visitor directory.']],
  ['Safety training', 'Prepare induction material for contractors and other visitors.', ['Use Add Safety Training to upload a safety video and add multiple-choice questions with a correct answer for each.', 'Review the Safety Video and Safety Service Kiosk settings when planning your site’s induction process.']],
] as const;

const questions = [
  ['Can employees schedule another visit for a returning guest?', 'Yes. In All Visitor, open the existing visitor’s record and select NEW APPOINTMENT. The appointment form shows their name and email so you can enter the details for the new visit.'],
  ['Can we ask visitors for an ID card?', 'The appointment form has an ID Card upload field. Admins can configure whether an ID card is mandatory. The form also accepts a profile image.'],
  ['What can we see on the dashboard?', 'Use the date filter or Today to view appointment, pending request, check-in and checkout totals. Visitor Pending, Visitor Check In and Visitor Check Out give staff a place to review the records behind those totals.'],
  ['Can we prepare a safety induction?', 'Admins can upload a safety video and write multiple-choice questions in Add Safety Training. Ask to see how a visitor completes the induction during your demo.'],
  ['Which notification settings are available?', 'Settings includes SMTP email configuration and a test email control. It also shows WhatsApp notification settings and the remaining message allowance. Confirm the triggers and delivery channels your setup will use during the demo.'],
] as const;

export function VisitorManagementPage() {
  return <><SiteHeader /><main className={styles.page}>
    <section className={overview.hero} aria-labelledby="visitor-title">
      <div className={overview.heroCopy}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/solutions">Solutions</Link><span>/ Visitor management</span></nav>
        <p className={styles.kicker}>EasyVisit</p>
        <h1 id="visitor-title">Visitor Management System</h1>
        <p>Schedule new and repeat visits, review pending requests, and see who has checked in or out for the day. EasyVisit keeps appointment details and visit history in one place for your hosts and front-desk team.</p>
        <div className={styles.actions}><Link className={styles.primary} href="/contact?solution=visitor-management#enquiry">Book an EasyVisit demo ↗</Link><a href="#visitor-journey">See the visit workflow ↓</a></div>
      </div>
      <div className={`${styles.heroVisual} ${overview.heroImage}`}>
        <Image src="/campaign/product-moments/visitor-management-v2.png" alt="A visitor checking in at a workplace reception desk" fill loading="eager" fetchPriority="high" sizes="100vw" />
      </div>
    </section>
    <nav className={overview.contents} aria-label="On this page">
      <a href="#visitor-features">Capabilities</a>
      <a href="#visitor-journey">Visit workflow</a>
      <a href="#visitor-deployment">Site setup</a>
      <a href="#visitor-faq">FAQs</a>
    </nav>

    <section className={styles.wash} aria-labelledby="features-title">
      <div className={`${styles.section} ${overview.featureLayout}`} id="visitor-features">
        <div>
          <h2 id="features-title">Appointments, requests and visitor records</h2>
        </div>
        <div className={`${overview.questions} ${overview.features}`}>
          {capabilities.map(([title, benefit, details], index) => (
            <details key={title} name="easyvisit-capability" open={index === 0}>
              <summary>{title}</summary>
              <p><strong>{benefit}</strong></p>
              <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className={styles.section} id="visitor-journey" aria-labelledby="journey-title">
      <h2 id="journey-title">How a scheduled visit works in EasyVisit</h2>
      <ol className={`${styles.timeline} ${overview.journey}`} role="list">{steps.map(([title, description, screen], index) => <li key={title}><span className={styles.number} aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><span className={styles.status}>{screen}</span></li>)}</ol>
    </section>

    <section className={styles.wash}><div className={styles.section} id="visitor-deployment" aria-labelledby="deployment-title">
      <h2 id="deployment-title">Set up EasyVisit for your site</h2>
      <div className={styles.detailGrid}>
        <article><h3>Locations and departments</h3><p>Configure companies, locations, areas and departments under Masters. When adding a staff user, associate them with a company, department and location.</p></article>
        <article><h3>Staff roles</h3><p>Assign Admin, Gate Keeper or Employee when adding users. In your demo, ask who handles walk-ins, issues passes and records arrivals and departures at the gate.</p></article>
        <article><h3>Entry and notification settings</h3><p>Review the ID card requirement, gate pass template, safety options, and email and WhatsApp settings. Confirm hosting, licensing and equipment for your site during the demo.</p></article>
      </div>
    </div></section>

    <section className={styles.section} aria-labelledby="industries-title"><p className={styles.kicker}>WHERE IT FITS</p><h2 id="industries-title">Visitor workflows by industry</h2><div className={styles.industryGrid}>{industries.map(([slug, title, description]) => <Link className={styles.industryCard} href={`/industries/${slug}`} key={slug}><div className={styles.industryImage}><Image src={`/campaign/industries/${slug}-desktop-v2.webp`} alt={`${title} workplace and visitor environment`} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><div><h3>{title} <span>↗</span></h3><p>{description}</p></div></Link>)}</div></section>

    <section className={styles.section} id="visitor-faq" aria-labelledby="visitor-faq-title">
      <h2 id="visitor-faq-title">Frequently asked questions</h2>
      <div className={overview.questions}>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>

    <section className={styles.section}><div className={styles.cta}><div><h2>See EasyVisit with your own visitor workflow</h2><p>Bring a typical visit, such as a returning vendor or a contractor who needs safety training. We’ll walk through the appointment, request review and visit history, then discuss what your reception and gate teams need.</p></div><div className={styles.ctaActions}><Link className={styles.primary} href="/contact?solution=visitor-management#enquiry">Book an EasyVisit demo ↗</Link><Link href="/software/visitor-management">Explore visitor software ↗</Link></div></div></section>
  <SolutionGuideLink id="visitor" />
    </main><SiteFooter /></>;
}
