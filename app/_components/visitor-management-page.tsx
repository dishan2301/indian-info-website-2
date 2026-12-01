import { SolutionGuideLink } from './solution-guide-page';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '../content';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import styles from './visitor-management.module.css';
import overview from './visitor-overview.module.css';

const steps = [
  ['Register the visitor', 'Capture visitor details, a photograph and ID proof. Schedule appointments with the host before arrival, or register the visitor at reception.', 'Registration received'],
  ['Request permission', 'Notify the host on arrival through SMS, email or WhatsApp and route the visit for approval. Plan the notification gateways as part of deployment.', 'Awaiting approval'],
  ['Authority reviews and approves', 'The authorised person reviews the purpose, visiting time and destination, then approves or declines. A declined request stays outside the entry workflow.', 'Approved / Declined'],
  ['Create the visitor pass', 'Print a visitor badge or pass in real time with the visitor’s photograph and visit details. Security uses the approved visit record for the reception handoff.', 'Pass issued'],
  ['Verify and record entry', 'Security checks the approved pass and identity under site policy, records the arrival time and directs the visitor to the host. Add escort requirements where needed.', 'Checked in'],
  ['Meet the host and complete the work', 'The visitor attends the meeting or carries out the approved work. Keep the visit open until departure; changes to the destination or visit duration need the required authorisation.', 'On site'],
  ['Return the pass and check out', 'On return to security or reception, collect the reusable pass or badge, record the departure time and close the visit. Mark the status Returned / Checked out so the visitor no longer appears on site.', 'Returned / Checked out'],
] as const;

const industries = [
  ['corporate', 'Corporate offices', 'Welcome interview candidates, clients and service partners with host approval and a clear reception handoff.'],
  ['manufacturing', 'Manufacturing plants', 'Review vendor and maintenance visits, define the work area and record departure at the gate.'],
  ['pharma', 'Pharma & research', 'Route visits to the responsible authority and plan escort requirements for controlled areas.'],
  ['education', 'Schools & campuses', 'Coordinate parent, guest and supplier visits with the office or department they are meeting.'],
  ['healthcare', 'Hospitals & healthcare', 'Plan vendor and administrative visits around department permissions and local visitor rules.'],
  ['logistics', 'Warehouses & logistics', 'Coordinate delivery partners, contractors and site visits with the responsible operations team.'],
] as const;

const capabilities = [
  ['Registration', 'Prepare for scheduled arrivals and walk-ins.', ['Schedule an appointment with the host or register a walk-in at reception.', 'Capture a photo and ID proof. Review the watchlist before admission.', 'Use the optional kiosk for self check-in.']],
  ['Photo badges', 'Give security a pass linked to the approved visit.', ['Print a badge with the visitor’s photo and visit details after approval.', 'Verify the pass at entry and collect reusable passes at checkout.']],
  ['Host alerts', 'Get approval before a visitor proceeds.', ['Notify the host when a visitor arrives by SMS, email or WhatsApp.', 'Route the visit for approval and agree which messaging gateways to use during setup.']],
  ['Live tracking', 'See who is waiting, on site or checked out.', ['Review visit status and entry and exit times from the reception and security dashboard.', 'Use role-based access to manage what staff can see across sites.']],
  ['Reports', 'Review visit history and know who is on site.', ['Export visitor records to Excel, PDF or CSV.', 'Generate an on-site visitor list for evacuation reporting.']],
  ['Integrations', 'Plan how EasyVisit connects to your entrance.', ['Use EasyVisit in a browser or through the Android app, with records held in local SQL Server.', 'Confirm optional access-device and kiosk compatibility before deployment.']],
] as const;

const questions = [
  ['Can we schedule visitors before they arrive?', 'Yes. Staff can schedule an appointment with the host in advance or register a walk-in at reception. The visit follows the configured approval process in either case.'],
  ['How does the host know their visitor has arrived?', 'EasyVisit can send an arrival alert by SMS, email or WhatsApp. Confirm the channels and gateways your site will use during setup.'],
  ['What does security check before letting a visitor in?', 'Reception can capture a photo and ID proof, review the watchlist and print a photo badge once the visit is approved. Security verifies the pass and identity according to site policy.'],
  ['Can visitors check themselves in or use our access devices?', 'Self check-in is available through an optional kiosk module. Access-device integration is also optional. Confirm the device model, credential and connection with our team.'],
  ['Where does EasyVisit store visitor data?', 'EasyVisit runs inside your network and stores visitor records in a locally hosted Microsoft SQL Server database. Confirm backup ownership, retention rules and which roles may access visitor data during deployment.'],
  ['Can we see who is still on site?', 'Yes. Reception and security can review active visits in the dashboard and produce an on-site visitor list for evacuation reporting. Recording checkout keeps that list current.'],
] as const;

const deviceOptions = [
  ['i-18', 'At controlled doors', 'Explore a door access reader for areas beyond reception when the approved visit requires controlled entry.'],
  ['ai-35', 'At identity checkpoints', 'Consider a face terminal where site policy calls for enrolled identity checks. Confirm visitor enrolment and data handling requirements.'],
  ['ts200-series', 'At pedestrian entrances', 'Consider a turnstile for a managed pedestrian lane with security supervision and an accessible alternate route.'],
  ['f1000-series-flap-barrier', 'At a reception lobby', 'Explore a flap barrier for a defined visitor entry lane after reception has verified the pass.'],
] as const;

export function VisitorManagementPage() {
  return <><SiteHeader /><main className={styles.page}>
    <section className={overview.hero} aria-labelledby="visitor-title">
      <div className={overview.heroCopy}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/solutions">Solutions</Link><span>/ Visitor management</span></nav>
        <p className={styles.kicker}>EasyVisit · On-premises software</p>
        <h1 id="visitor-title">Visitor Management System</h1>
        <p>EasyVisit is an on-premises visitor management system for offices, factories and other staffed entrances. Reception can register guests, obtain host approval, print photo badges and see who is still on site.</p>
        <div className={styles.actions}><Link className={styles.primary} href="/contact?solution=visitor-management">Book an EasyVisit demo ↗</Link><a href="#visitor-journey">See how a visit works ↓</a></div>
      </div>
      <div className={`${styles.heroVisual} ${overview.heroImage}`}>
        <Image src="/campaign/product-moments/visitor-management-v2.png" alt="A visitor checking in at a workplace reception desk" fill fetchPriority="high" sizes="100vw" />
      </div>
    </section>
    <nav className={overview.contents} aria-label="On this page">
      <a href="#visitor-features">Capabilities</a>
      <a href="#visitor-journey">Visit workflow</a>
      <a href="#visitor-deployment">Deployment</a>
      <a href="#visitor-faq">FAQs</a>
    </nav>

    <section className={styles.wash} aria-labelledby="features-title">
      <div className={`${styles.section} ${overview.featureLayout}`} id="visitor-features">
        <div>
          <p className={styles.kicker}>EasyVisit capabilities</p>
          <h2 id="features-title">Everything reception needs to manage a visit</h2>
          <p className={styles.intro}>Explore what EasyVisit does for reception, hosts and security, from registering an arrival to pulling an on-site visitor list.</p>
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
      <p className={styles.kicker}>VISIT WORKFLOW</p><h2 id="journey-title">From appointment to checkout</h2><p className={styles.intro}>A suggested workflow to configure around your approval rules, reception team and security policy.</p>
      <figure className={overview.journeyFigure}>
        <Image
          src="/campaign/solutions/visitor-journey.webp"
          alt="A visitor registers at reception, receives a badge after host approval, attends a meeting and returns the badge before leaving."
          width={2172}
          height={724}
          sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1280px) calc(100vw - 48px), 1232px"
        />
        <figcaption className={overview.journeyStages}>
          <span>Register</span>
          <span>Approve &amp; badge</span>
          <span>Meet the host</span>
          <span>Check out</span>
        </figcaption>
      </figure>
      <ol className={`${styles.timeline} ${overview.journey}`} role="list">{steps.map(([title, description, status], index) => <li key={title}><span className={styles.number} aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><span className={styles.status}>{status}</span></li>)}</ol>
    </section>

    <section className={styles.wash} aria-labelledby="visibility-title"><div className={styles.section}><p className={styles.kicker}>KEEP THE DAILY RECORD CLEAR</p><h2 id="visibility-title">Know who is waiting, on site, or returned.</h2><div className={styles.detailGrid}>
      <article><h3>Reception & security</h3><p>Use the real-time admin and security dashboard to monitor visitor movement, review visit details and track entry and exit.</p></article>
      <article><h3>Hosts & authorities</h3><p>Schedule appointments, receive arrival alerts by SMS, email or WhatsApp, and approve visits through the host-based workflow.</p></article>
      <article><h3>Visit records</h3><p>Generate visitor reports and export records in Excel, PDF or CSV. Produce an instant list of visitors on site for emergency evacuation reporting.</p></article>
    </div></div></section>

    <section className={styles.wash} aria-labelledby="package-title"><div className={styles.section}>
      <p className={styles.kicker}>THE EASYVISIT PACKAGE</p><h2 id="package-title">Software and reception essentials, together.</h2>
      <div className={styles.detailGrid}>
        <article><h3>Locally hosted software</h3><p>EasyVisit on-premises software license, web-based user interface and a locally hosted Microsoft SQL Server database.</p></article>
        <article><h3>Reception equipment</h3><p>A 10-inch Android display screen for security check, a web camera and a visitor badge printer.</p></article>
        <article><h3>Included access & licensing</h3><p>Admin dashboard access for 2 users and visitor license support for up to 1,000 users.</p></article>
      </div>
      <p className={styles.note}>Access device integration and the self check-in kiosk module are optional. Confirm the selected hardware, modules and licensing scope in your proposal.</p>
    </div></section>

    <section className={styles.section} id="visitor-deployment" aria-labelledby="deployment-title">
      <p className={styles.kicker}>DEPLOYMENT & SYSTEM REQUIREMENTS</p><h2 id="deployment-title">What EasyVisit needs to run on site</h2>
      <p className={styles.intro}>EasyVisit is a browser-accessible application with local data storage and an Android app for check-in and monitoring. It supports the latest versions of Google Chrome and Microsoft Edge.</p>
      <div className={`${styles.detailGrid} ${overview.deployment}`}>
        <article><h3>Reception and security</h3><p>Staff use a browser or the Android app to check people in. A camera captures photographs and the badge printer issues passes at reception.</p></article>
        <article><h3>On-site application and records</h3><p>The EasyVisit application runs within your network and writes visit records to your local Microsoft SQL Server. Role-based access controls who can view or manage those records.</p></article>
        <article><h3>Notifications and entry hardware</h3><p>Host alerts use the configured notification gateway. Confirm internet access for messaging and review any optional kiosk or access-device connection before installation.</p></article>
      </div>
      <dl className={styles.specifications}>
        {[['Deployment', 'On-premises, installed within the client’s network'], ['Database', 'Microsoft SQL Server, hosted locally'], ['Processor', 'Intel i7 (latest generation) or Xeon (4+ cores)'], ['Memory', '32 GB DDR4 RAM'], ['Storage', '1 TB SSD'], ['Operating system', 'Windows 11 Pro / Windows Server 2022 (or latest)'], ['Internet & gateway', 'Internet required for SMS and email notifications; gateway provided by the client']].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <p className={styles.note}>The server and minimum system requirements above are client-provided. Review network access, notification gateways and the Android deployment with our team before installation.</p>
    </section>

    <section className={styles.section} aria-labelledby="industries-title"><p className={styles.kicker}>WHERE IT FITS</p><h2 id="industries-title">Built around the place you welcome people.</h2><p className={styles.intro}>Use the same approval-to-return journey, with rules that reflect the people and areas at your site.</p><div className={styles.industryGrid}>{industries.map(([slug, title, description]) => <Link className={styles.industryCard} href={`/industries/${slug}`} key={slug}><div className={styles.industryImage}><Image src={`/campaign/industries/${slug}-desktop-v2.webp`} alt={`${title} workplace and visitor environment`} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><div><h3>{title} <span>↗</span></h3><p>{description}</p></div></Link>)}</div></section>

    <section className={styles.wash} aria-labelledby="devices-title"><div className={styles.section}><p className={styles.kicker}>EXPLORE ALONGSIDE EASYVISIT · ON-PREMISES VISITOR MANAGEMENT</p><h2 id="devices-title">Match the entrance to the visitor journey.</h2><p className={styles.intro}>Start with reception and approval, then consider the hardware your entrance needs. These are options to review with our team; software integration, supported credentials and pass validation depend on the selected configuration.</p><div className={styles.deviceGrid}>{deviceOptions.map(([slug, label, description]) => {
      const product = products.find(item => item.slug === slug);
      if (!product?.image) return null;
      return <article className={styles.deviceCard} key={slug}><Link href={`/products/${slug}`} className={styles.deviceImage}><Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 85vw, (max-width: 1000px) 40vw, 22vw" /></Link><p className={styles.kicker}>{label}</p><h3>{product.name}</h3><p>{description}</p><Link className={styles.textLink} href={`/products/${slug}`}>Explore device ↗</Link></article>;
    })}</div><p className={styles.note}>The package includes a 10-inch Android display, web camera and badge printer. Access device integration is optional; confirm the supported model and connection for any additional entrance hardware.</p></div></section>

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

    <section className={styles.section}><div className={styles.cta}><div><p className={styles.kicker}>PLAN YOUR RECEPTION & GATE</p><h2>Who approves a visit at your site?</h2><p>Tell us about your reception, office locations and host approval process. We’ll review the EasyVisit package, your local server and notification gateways, plus any optional kiosk or access-device integration.</p></div><div className={styles.ctaActions}><Link className={styles.primary} href="/contact?solution=visitor-management">Discuss your requirements ↗</Link><Link href="/software/visitor-management">Explore visitor software ↗</Link></div></div></section>
  <SolutionGuideLink id="visitor" />
    </main><SiteFooter /></>;
}
