import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { StructuredData } from '@/components/structured-data';
import { absoluteUrl, createPageMetadata } from '@/lib/site';
import { guideAsset, solutionGuides, type SolutionGuide } from '../solution-guides';
import { guideDetails } from '../solution-guide-details';
import type { Insight } from '../insights/content';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import styles from './solution-guide.module.css';

const contents = [
  ['workflow', 'How it works'],
  ['details', 'System details'],
  ['handoff', 'Systems and roles'],
  ['example', 'Worked example'],
  ['compare', 'Compare setups'],
  ['checklist', 'Planning checklist'],
  ['demo', 'What to check in a demo'],
  ['references', 'Sources and next steps'],
] as const;

export function solutionGuideMetadata(guide: SolutionGuide) {
  return createPageMetadata({ title: guide.title, description: guide.summary, path: guide.path, image: guideAsset(guide, 'scene'), type: 'article' });
}

export function SolutionGuideLink({ id }: { id: string }) {
  const guide = solutionGuides.find(item => item.id === id);
  if (!guide) return null;
  return <aside className={styles.guideLink} aria-label="Related buyer guide">
    <BookOpen aria-hidden="true" size={23} />
    <div className={styles.guideLinkCopy}><p className={styles.guideLinkLabel}>Buyer guide</p><h2 className={styles.guideLinkTitle}>{guide.title}</h2></div>
    <Link href={guide.path}>Read the full guide <ArrowRight aria-hidden="true" size={17} /></Link>
  </aside>;
}

export function SolutionGuidePage({ guide, technicalArticle, faqs }: {
  guide: SolutionGuide;
  technicalArticle?: Insight;
  faqs?: readonly { question: string; answer: string }[];
}) {
  const next = solutionGuides.find(item => item.id === guide.next);
  const detail = guideDetails[guide.id];
  const scene = guideAsset(guide, 'scene');
  const workflow = guideAsset(guide, 'workflow');
  const references = [...new Map([
    ...guide.sources.map(source => [source.href, source] as const),
    ...(technicalArticle?.sources ?? []).map(source => [source.url, { href: source.url, title: source.title }] as const),
  ]).values()];
  const articleUrl = absoluteUrl(guide.path);
  return <>
    <SiteHeader />
    <main className={styles.page}>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Article', headline: guide.title, description: guide.summary, image: absoluteUrl(scene), mainEntityOfPage: articleUrl, author: { '@type': 'Organization', name: 'Indian Infotech Editorial Team', url: absoluteUrl('/about-us') }, publisher: { '@type': 'Organization', name: 'Indian Infotech', url: absoluteUrl('/') } },
          { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Solutions', item: absoluteUrl('/solutions') }, { '@type': 'ListItem', position: 2, name: guide.title, item: articleUrl }] },
          ...(faqs?.length ? [{ '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }] : []),
        ],
      }} />
      <article>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/solutions#buyer-guides">Solution buyer guides</Link><span aria-hidden="true">/</span><span aria-current="page">{guide.group}</span></nav>
              <h1>{guide.title}</h1>
              <p>{guide.summary}</p>
              <Link className={styles.heroLink} href={guide.product.href}>{guide.product.label} <ArrowRight aria-hidden="true" size={18} /></Link>
            </div>
            <figure>
              <Image src={scene} alt="" width={1440} height={960} sizes="(max-width: 760px) 100vw, 48vw" fetchPriority="high" />
              <figcaption>AI illustration of an example workplace</figcaption>
            </figure>
          </div>
        </header>

        <div className={styles.body}>
          <nav className={styles.contents} aria-label="On this page">
            <span>In this guide</span>
            <ul>{contents.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>

          <section id="workflow" aria-labelledby="workflow-title" className={styles.workflow}>
            <h2 id="workflow-title">How it works</h2>
            <figure className={styles.workflowImage}>
              <Image src={workflow} alt={guide.visual} width={1800} height={600} sizes="(max-width: 1240px) 100vw, 1160px" />
              <figcaption>AI illustration of the workflow in an example workplace</figcaption>
            </figure>
            <ol className={styles.steps} role="list">
              {guide.workflow.map(({ title, detail }, index) => <li key={title}>
                <div className={styles.mobileStage} style={{ backgroundImage: `url(${workflow})`, backgroundPositionX: `${index * 100 / (guide.workflow.length - 1)}%` }} aria-hidden="true" />
                <div className={styles.stepBody}><span className={styles.stepNumber} aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{detail}</p></div>
              </li>)}
            </ol>
            <h3 className={styles.processTitle}>{detail.title}</h3>
            <ol className={styles.process} role="list">
              {detail.stages.map((stage, index) => <li key={stage}>
                <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>{stage}
              </li>)}
            </ol>
          </section>

          <section id="details" aria-labelledby="details-title">
            <h2 id="details-title">System details</h2>
            <figure className={styles.systemMap}>
              <figcaption>Typical systems and handoffs</figcaption>
              <ol className={styles.handoffs} role="list">
                {detail.systems.map(system => <li key={system}>{system}</li>)}
              </ol>
            </figure>
            <div className={styles.guideTopics}>
              {detail.topics.map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}
            </div>
          </section>

          <section id="handoff" aria-labelledby="handoff-title">
            <h2 id="handoff-title">What each system or team handles</h2>
            <ol className={styles.handoffs} role="list">
              {guide.handoff.map(({ owner, record }) => <li key={owner}><h3>{owner}</h3><p>{record}</p></li>)}
            </ol>
          </section>

          <section id="example" aria-labelledby="example-title" className={styles.examples}>
            <div><h2 id="example-title">{guide.example.title}</h2><p>{guide.example.detail}</p></div>
            <aside><h3>{guide.exception.title}</h3><p>{guide.exception.detail}</p></aside>
          </section>

          <section id="compare" aria-labelledby="compare-title">
            <h2 id="compare-title">Compare common setups</h2>
            <div className={styles.compare}>
              {guide.comparison.map(({ title, detail }) => <div key={title}><h3>{title}</h3><p>{detail}</p></div>)}
            </div>
          </section>

          <section id="checklist" aria-labelledby="checklist-title">
            <h2 id="checklist-title">{guide.id === 'consultation' ? 'What to put in your site brief' : 'What to prepare for your site'}</h2>
            <dl className={styles.decisions}>{guide.decisions.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
            <Link className={styles.textLink} href={guide.id === 'consultation' ? '/solution-builder' : '/insights/solution-consultation-site-brief'}>{guide.id === 'consultation' ? 'Open the site brief builder' : 'Read the site brief guide'} <ArrowRight aria-hidden="true" size={16} /></Link>
          </section>

          <section id="demo" className={styles.demo} aria-labelledby="demo-title">
            <h2 id="demo-title">What to check in a demo</h2><p>{guide.demo}</p>
            <dl className={styles.acceptance}>
              {detail.tests.map(([scenario, expected]) => <div key={scenario}><dt>{scenario}</dt><dd>{expected}</dd></div>)}
            </dl>
            <Link className={styles.heroLink} href={guide.product.href}>{guide.product.label} <ArrowRight aria-hidden="true" size={17} /></Link>
          </section>

          {technicalArticle ? <section aria-labelledby="technical-title" className={styles.extra}>
            <h2 id="technical-title">Technical design notes</h2>
            {technicalArticle.researchNote && <p>{technicalArticle.researchNote}</p>}
            {technicalArticle.sections.map(section => <details key={section.title}><summary>{section.title}</summary><p>{section.body}</p>{section.points && (section.ordered ? <ol>{section.points.map(point => <li key={point}>{point}</li>)}</ol> : <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>)}</details>)}
          </section> : null}

          {faqs?.length ? <section className={styles.extra} aria-labelledby="guide-faq"><h2 id="guide-faq">Common questions</h2>
            {faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section> : null}

          <section id="references" aria-labelledby="references-title" className={styles.references}>
            <h2 id="references-title">Sources and next steps</h2>
            <ul>{references.map(({ href, title }) => <li key={href}><a href={href}>{title}</a></li>)}</ul>
            <h3>Further reading for buyer comparisons</h3>
            <ul>{detail.references.map(([title, href]) => <li key={href}><a href={href}>{title}</a></li>)}</ul>
            {next && <div><span>Related buyer guide</span><Link className={styles.textLink} href={next.path}>{next.title} <ArrowRight aria-hidden="true" size={16} /></Link></div>}
          </section>
        </div>
      </article>
    </main>
    <SiteFooter />
  </>;
}
