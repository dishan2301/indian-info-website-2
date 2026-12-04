import { SolutionGuideLink } from './solution-guide-page';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '../content';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import styles from './visitor-management.module.css';
import interlock from './door-interlock.module.css';

const workflowImage = '/campaign/core-systems/door-interlock-workflow-innte33.webp';
const journey = [
  ['Door A opens', 'Once access is approved and Door B is confirmed closed, the controller releases Door A.'],
  ['Door B stays locked', 'The person enters the airlock. Door B stays locked while Door A is open.'],
  ['Door A closes', 'The door-position sensor confirms that Door A has closed.'],
  ['Door B opens', 'The controller can now release Door B for passage into the secure room.'],
] as const;
const industries = [
  ['pharma', 'Pharma & clean areas', 'Coordinate passage through changing rooms and airlock entrances, with door sequencing planned around the facility’s operating procedure.', 'Gowning rooms · Controlled transitions'],
  ['healthcare', 'Healthcare & laboratories', 'Define a controlled transition into selected laboratory or support areas, with clear permissions and responsibility for exceptions.', 'Laboratory access · Authorised staff'],
  ['manufacturing', 'Manufacturing & engineering', 'Manage movement between production areas, inspection rooms and spaces where two connected doors need a defined sequence.', 'Production zones · Inspection rooms'],
  ['banking', 'Banking & secure offices', 'Review an interlocked entrance for selected restricted areas where entry needs a coordinated door sequence and staff oversight.', 'Restricted rooms · Supervised entry'],
  ['corporate', 'Corporate & technical spaces', 'Plan entry to selected technical or restricted rooms while keeping everyday reception and employee entrances straightforward.', 'Technical rooms · Restricted zones'],
  ['logistics', 'Warehouses & logistics', 'Consider coordinated doors at selected secure transitions, alongside separate plans for loading routes, staff entry and vehicle movement.', 'Secure transitions · Site boundaries'],
] as const;
const coreDevices = ['door-interlock-system', 'door-interlock-card-mb01', 'em-lock-600lbs', 'gs03-go-stop-push-button'];
const entranceSlugs = ['cmp-200', 'fbl-200', 'fbl-300', 'fht2300-series', 'ts200-series', 'd4330-metal-detector', 'tripod-barrier-heavy', 'f1000-series-flap-barrier', 'ind-300sb'];
const entranceUses: Record<string, string> = {
  'cmp-200': 'Organise vehicle entry at the outer gate with a boom barrier and the selected entry-control arrangement.',
  'fbl-200': 'Create a defined flap-barrier lane for approved pedestrian entry at a reception or staff entrance.',
  'fbl-300': 'Explore a flap-barrier lane for a planned pedestrian route and the site’s access-checking process.',
  'fht2300-series': 'Review a full-height turnstile for a perimeter or restricted pedestrian checkpoint.',
  'ts200-series': 'Organise routine pedestrian entry with a tripod turnstile and an appropriate reader configuration.',
  'd4330-metal-detector': 'Add a staffed walk-through screening point where the site’s security procedure requires screening.',
  'tripod-barrier-heavy': 'Consider a tripod barrier for a supervised pedestrian checkpoint with a defined entry route.',
  'f1000-series-flap-barrier': 'Review a flap-barrier entrance for a managed pedestrian lane at a lobby or site entry.',
  'ind-300sb': 'Consider a swing-barrier lane for controlled pedestrian movement and the selected access system.',
};

function DeviceCards({ slugs, entrance = false }: { slugs: string[]; entrance?: boolean }) {
  return <div className={entrance ? interlock.productGrid : styles.deviceGrid}>{slugs.map(slug => {
    const product = products.find(item => item.slug === slug);
    if (!product?.image) return null;
    return <article className={styles.deviceCard} key={slug}><Link className={styles.deviceImage} href={`/products/${slug}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 85vw, (max-width: 1000px) 40vw, 28vw" /></Link><p className={styles.kicker}>{product.authentication} · {product.application}</p><h3>{product.name}</h3><p>{entrance ? entranceUses[slug] : product.description}</p><Link className={styles.textLink} href={`/products/${slug}`}>View product details ↗</Link></article>;
  })}</div>;
}

export function DoorInterlockPage() {
  return <><SiteHeader /><main className={`${styles.page} ${interlock.page}`}>
    <section className={`${styles.hero} ${interlock.hero}`} aria-labelledby="interlock-title">
      <div className={styles.heroCopy}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/solutions">Solutions</Link><span>/ Door interlock system</span></nav>
        <h1 id="interlock-title">Door Interlock System</h1>
        <p className={interlock.heroLead}>Door B stays locked until Door A closes.</p>
        <p>A door interlocking system uses door-position sensors and a controller to manage entry through connected doors. Cleanrooms, airlocks and restricted areas use this sequence to control access and maintain separation between spaces.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#interlock-workflow">See how it works ↓</a>
          <Link href="/contact?solution=door-interlock-system">Discuss your site ↗</Link>
        </div>
      </div>
      <div className={interlock.heroVisual}>
        <Image className={interlock.sectionImage} src="/campaign/core-systems/door-interlock-airlock-touchless.webp" alt="A gloved hand hovers near the no-touch switch by the open cleanroom door. The second door has its own switch and stays closed under a red status light." width={1536} height={1024} loading="eager" fetchPriority="high" sizes="(max-width: 850px) calc(100vw - 40px), (max-width: 1440px) 50vw, 720px" />
      </div>
    </section>

    <section className={`${styles.section} ${interlock.split}`} aria-labelledby="purpose-title">
      <div>
        <p className={styles.kicker}>WHY USE AN INTERLOCK?</p>
        <h2 id="purpose-title">Keep connected doors from opening together.</h2>
        <p className={styles.intro}>An interlock uses door-position feedback to hold one door secured while another is open. In an airlock or gowning room, opening doors in sequence helps maintain the separation between areas and supports pressure control where the facility requires it.</p>
        <p className={styles.intro}>At a restricted entrance, the same sequence controls how people move between checkpoints. A no-touch request switch lets staff start the door sequence by holding a hand near the sensor.</p>
      </div>
      <Image className={interlock.sectionImage} src="/campaign/core-systems/door-interlock-cleanroom-touchless.webp" alt="A cleanroom worker holds a gloved hand near a wall-mounted no-touch switch. Both airlock doors have matching switches." width={1672} height={941} sizes="(max-width: 850px) 100vw, 50vw" />
    </section>

    <section className={`${styles.wash} ${interlock.workflow}`} id="interlock-workflow" aria-labelledby="workflow-title">
      <div className={styles.section}>
        <p className={styles.kicker}>HOW IT WORKS</p>
        <h2 id="workflow-title">One door opens at a time.</h2>
        <figure className={interlock.workflowFigure}>
          <Image className={interlock.sectionImage} src={workflowImage} alt="Four connected doors labeled A through D from right to left. Door C is open while A, B and D stay closed. An INNTE33-style no-touch exit switch is mounted beside each door." width={1672} height={941} sizes="(max-width: 1280px) calc(100vw - 48px), 1232px" />
          <figcaption><a href={workflowImage}>View full-size diagram <span aria-hidden="true">↗</span></a></figcaption>
        </figure>
        <h3>Two-door interlock sequence</h3>
        <ol className={interlock.steps} role="list">
          {journey.map(([title, description], index) => (
            <li key={title}>
              <span className={styles.number} aria-hidden="true">{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
        <div className={interlock.workflowAlert}>
          <strong>If a door is left open</strong>
          <p>The other door stays locked during normal operation. The controller can trigger an alarm if a door stays open beyond the configured time.</p>
        </div>
        <p className={styles.intro}><strong>How is a door interlock used in a cleanroom?</strong> The controller checks whether the first door is closed before releasing the next. This helps maintain separation between rooms and supports the facility’s pressure-control procedure where required.</p>
        <p className={styles.note}>Confirm emergency release, fire-system interfaces, power-loss behaviour and accessible egress during site design. <a href="/product-pdfs/door-interlock-system.pdf">Read the door interlock controller datasheet (PDF)</a>.</p>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="industries-title"><p className={styles.kicker}>WHERE IT FITS</p><h2 id="industries-title">Different workplaces. A defined transition.</h2><p className={styles.intro}>Start with the area and its operating procedure. These are examples to assess with your facilities and security teams.</p><div className={styles.industryGrid}>{industries.map(([slug, title, description, context]) => <Link className={styles.industryCard} key={slug} href={`/industries/${slug}`}><div className={styles.industryImage}><Image src={`/campaign/industries/${slug}-desktop-v2.webp`} alt={`${title} industry environment`} fill sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 33vw" /></div><div><p className={styles.kicker}>{context}</p><h3>{title} <span>↗</span></h3><p>{description}</p></div></Link>)}</div></section>

    <section className={styles.wash} aria-labelledby="hardware-title">
      <div className={styles.section}>
        <p className={styles.kicker}>INDIAN INFOTECH DOOR INTERLOCK CONTROLLERS</p>
        <h2 id="hardware-title">2-, 4-, and 8-Door Interlocking Terminal Panels</h2>
        <p className={styles.intro}>Indian Infotech’s modular door interlocking system coordinates entry through connected doors in pharmaceutical cleanrooms, laboratories, gowning rooms and other pressure-controlled areas. During normal operation, the controller uses door-position feedback to keep the other interlocked doors secured while one door is released. Sequential opening helps maintain separation between areas and supports the facility’s air-pressure control.</p>
        <div className={styles.detailGrid}>
          <article><h3>2 doors</h3><p>IND201DL</p></article>
          <article><h3>4 doors</h3><p>IND401DL</p></article>
          <article><h3>8 doors</h3><p>IND801DL</p></article>
        </div>
        <p className={styles.note}>The range also includes 3- and 6-door configurations. The published controller features include LED status indication, door-sensing inputs and an emergency switch input. Confirm the door sequence, alarm requirements, fire interface and emergency release behaviour for your site.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/contact?solution=door-interlock-system">Contact Us ↗</Link>
          <a href="/product-pdfs/door-interlock-system.pdf">Read the controller datasheet ↗</a>
        </div>
        <DeviceCards slugs={coreDevices} />
        <p className={styles.note}>Door-status contacts, suitable power supplies, release interfaces and readers are selected during design. The products shown are options to review for your installation.</p>
      </div>
    </section>

    <section className={styles.section} id="entrance-products" aria-labelledby="entrance-title"><p className={styles.kicker}>PLAN THE WIDER ENTRANCE</p><h2 id="entrance-title">From the outer gate to the controlled door.</h2><p className={styles.intro}>A site may need vehicle barriers, flap barriers, turnstiles or screening before someone reaches an interlocked area. Explore these entrance management products as part of the wider site plan.</p><div className={interlock.callout}><strong>Choose equipment for each checkpoint.</strong><p>Flap barriers manage a pedestrian lane; interlocks coordinate connected doors. Use each where it fits the journey. Any connection between systems needs a compatibility review.</p></div><DeviceCards slugs={entranceSlugs} entrance /></section>

    <section className={styles.wash} aria-labelledby="planning-title">
      <div className={styles.section}>
        <p className={styles.kicker}>BEFORE YOU SELECT DEVICES</p>
        <h2 id="planning-title">Define how each door should behave.</h2>
        <div className={styles.detailGrid}>
          <article><h3>Map the doors</h3><p>Record the door count, direction of travel and existing hardware. For each door, identify which other doors must be closed before it can release.</p></article>
          <article><h3>Choose inputs and indicators</h3><p>Decide where people request access, how the controller detects door position and which lights or sounders indicate when to wait, proceed or call for help.</p></article>
          <article><h3>Agree on exceptions</h3><p>Define release and door-held-open times. Review emergency release, fire-system signals, power-loss behaviour and accessible egress with the site team.</p></article>
        </div>
      </div>
    </section>
    <section className={styles.section}><div className={styles.cta}><div><p className={styles.kicker}>LET’S REVIEW YOUR SITE</p><h2>Bring your doorway plan.<br />We’ll map the sequence.</h2><p>Tell us about the connected areas, door count and existing entry equipment. Our team can review the workflow and suitable hardware with you.</p></div><div className={styles.ctaActions}><Link className={styles.primary} href="/contact?solution=door-interlock-system">Discuss your requirements ↗</Link><Link href="/products">Explore the product catalogue ↗</Link></div></div></section>
  <SolutionGuideLink id="interlock" />
    </main><SiteFooter /></>;
}
