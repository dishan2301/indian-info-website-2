import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { StructuredData } from '@/components/structured-data';
import { absoluteUrl } from '@/lib/site';
import { heximedia } from '../heximedia-content';
import { AdsLauncherHeroVideo } from './ads-launcher-hero-video';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import styles from './heximedia.module.css';

type Step = { title: string; description: string };

function Workflow({ steps }: { steps: readonly Step[] }) {
  return <ol className={styles.workflow} role="list">
    {steps.map(({ title, description }, index) => <li key={title}>
      <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
      <div><h3>{title}</h3><p>{description}</p></div>
    </li>)}
  </ol>;
}

export function HeximediaPage() {
  const product = heximedia;
  const { hero, media, playback, governance, connections, faqs, cta } = product;

  return <><SiteHeader /><main className={styles.page}>
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Solutions', item: absoluteUrl('/solutions') },
      { '@type': 'ListItem', position: 2, name: product.name, item: absoluteUrl(product.path) },
    ] }} />
    <section className={styles.hero} aria-labelledby="heximedia-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/solutions">Solutions</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{product.name}</p>
            <h1 id="heximedia-title">{hero.title}</h1>
            <p className={styles.heroDescription}>{hero.description}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={cta.demo.href}>{cta.demo.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>
              <a className={styles.secondary} href={cta.workflow.href}>{cta.workflow.label}<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <AdsLauncherHeroVideo src={hero.video} poster={hero.visual.src} width={hero.visual.width} height={hero.visual.height} />
            <figcaption className={styles.heroCaption}>{hero.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section className={styles.media} id="how-it-works" aria-labelledby="heximedia-media">
      <div className={`${styles.container} ${styles.section}`}>
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>Media workflow</p><h2 id="heximedia-media">{media.title}</h2></div>
        <Workflow steps={media.steps} />
        <div className={styles.features}>
          {media.features.filter((feature) => feature.visible).map(({ id, title, label, description, details }) => <article key={id} className={styles.feature}>
            <div>
              <p className={styles.eyebrow}>{label}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              {id === 'devices' ? <figure className={styles.layoutFigure}>
                <div className={styles.layouts}>{details.map((layout, layoutIndex) => <div key={layout}>
                  <div className={styles.layoutIcon} data-layout={layoutIndex + 1} aria-hidden="true">
                    {Array.from({ length: layoutIndex + 1 }, (_, pane) => <span key={pane} />)}
                  </div>
                  <span>{layout}</span>
                </div>)}</div>
                <figcaption>Layout illustrations</figcaption>
              </figure> : <ul className={styles.formats} aria-label="Media options">{details.map((format) => <li key={format}>{format}</li>)}</ul>}
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className={styles.playback} id="campaign-playback" aria-labelledby="heximedia-playback">
      <div className={`${styles.container} ${styles.section} ${styles.playbackGrid}`}>
        <div>
          <h2 id="heximedia-playback" className={styles.playbackTitle}>{playback.title}</h2>
          <dl className={styles.playbackOptions}>
            {playback.options.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
          </dl>
        </div>
        <figure className={styles.playbackFigure}>
          <Image {...playback.visual} sizes="(max-width: 760px) 94vw, (max-width: 1250px) 47vw, 580px" />
          <figcaption>{playback.caption}</figcaption>
        </figure>
      </div>
    </section>

    <section className={`${styles.container} ${styles.section} ${styles.admin}`} aria-labelledby="heximedia-admin">
      <div className={styles.sectionHeading}><p className={styles.eyebrow}>Administration</p><h2 id="heximedia-admin">{governance.title}</h2></div>
      <div className={styles.useCases}>{governance.items.map(({ title, description }) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>
    </section>

    <section className={styles.connections} aria-labelledby="heximedia-connections">
      <div className={`${styles.container} ${styles.section} ${styles.split}`}>
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>Connections</p><h2 id="heximedia-connections">{connections.title}</h2></div>
        <dl>{connections.items.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      </div>
    </section>

    <section className={`${styles.container} ${styles.section} ${styles.split}`} aria-labelledby="heximedia-faq">
      <div className={styles.sectionHeading}><h2 id="heximedia-faq">{product.name} FAQs</h2></div>
      <div className={styles.faqs}>{faqs.map(({ question, answer }) => <details key={question}>
        <summary>{question}<Plus size={19} aria-hidden="true" /></summary><p>{answer}</p>
      </details>)}</div>
    </section>

    <section className={styles.demo} aria-labelledby="heximedia-demo">
      <div className={`${styles.container} ${styles.section} ${styles.demoInner}`}>
        <div><h2 id="heximedia-demo">{cta.finalTitle}</h2><p>{cta.finalDescription}</p></div>
        <Link className={styles.button} href={cta.demo.href}>{cta.demo.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </section>
  </main><SiteFooter /></>;
}
