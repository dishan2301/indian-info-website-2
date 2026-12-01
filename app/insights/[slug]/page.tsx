import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StructuredData } from '@/components/structured-data';
import { absoluteUrl, createPageMetadata } from '@/lib/site';
import { PageHero } from '../../_components/page-hero';
import { SiteFooter } from '../../_components/site-footer';
import { SiteHeader } from '../../_components/site-header';
import { insights } from '../content';
import { SolutionGuidePage, solutionGuideMetadata } from '../../_components/solution-guide-page';
import { solutionGuides } from '../../solution-guides';
import { getPublishedInsight } from '@/lib/sanity/content';
import { PortableText } from 'next-sanity';

export const revalidate = 300;
export const dynamicParams = true;

export function generateStaticParams() { return insights.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = solutionGuides.find(item => item.path === `/insights/${slug}`);
  if (guide) return solutionGuideMetadata(guide);
  const cmsArticle = await getPublishedInsight(slug);
  if (cmsArticle) return createPageMetadata({ title: cmsArticle.seo?.title || cmsArticle.title, description: cmsArticle.seo?.description || cmsArticle.summary, path: `/insights/${slug}`, image: cmsArticle.mainImage?.asset?.url || null, type: 'article', noIndex: cmsArticle.seo?.noIndex === true || !cmsArticle.body?.length });
  const article = insights.find((item) => item.slug === slug);
  return article ? createPageMetadata({ title: article.title, description: article.summary, path: `/insights/${article.slug}`, image: article.image, type: 'article' }) : {};
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = solutionGuides.find(item => item.path === `/insights/${slug}`);
  if (guide) return <SolutionGuidePage guide={guide} technicalArticle={guide.id === 'interlock' ? insights.find(item => item.slug === slug) : undefined} />;
  const cmsArticle = await getPublishedInsight(slug);
  if (cmsArticle) {
    const image = cmsArticle.mainImage?.asset?.url;
    const cmsArticleSchema = { '@context': 'https://schema.org', '@type': cmsArticle._type === 'companyNews' ? 'NewsArticle' : 'BlogPosting', headline: cmsArticle.title, description: cmsArticle.summary, ...(image ? { image } : {}), author: { '@type': 'Person', name: cmsArticle.author?.name || 'Indian Infotech Editorial Team' }, publisher: { '@type': 'Organization', name: 'Indian Infotech', url: absoluteUrl('/') }, datePublished: cmsArticle.publishedAt, dateModified: cmsArticle.publishedAt, mainEntityOfPage: absoluteUrl(`/insights/${slug}`) };
    const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'News & insights', item: absoluteUrl('/insights') }, { '@type': 'ListItem', position: 3, name: cmsArticle.title, item: absoluteUrl(`/insights/${slug}`) }] };
    return <main><SiteHeader /><StructuredData data={cmsArticleSchema} /><StructuredData data={breadcrumbSchema} /><PageHero eyebrow={`${cmsArticle._type === 'companyNews' ? 'Company update' : cmsArticle._type === 'researchArticle' ? 'Research article' : 'Blog'} · ${new Date(cmsArticle.publishedAt).toLocaleDateString('en-IN')}`} title={cmsArticle.title} description={cmsArticle.summary} marker="II / ARTICLE" breadcrumbs={[{label: 'News & insights', href: '/insights'}, {label: cmsArticle.title}]} path={`/insights/${slug}`} /><article className="insight-article">{image ? <div className="insight-article-image"><Image src={image} alt={cmsArticle.mainImage?.alt || cmsArticle.title} fill priority sizes="(max-width: 900px) 100vw, 72vw" /></div> : null}<div className="insight-article-body"><p className="insight-byline">By {cmsArticle.author?.name || 'Indian Infotech Editorial Team'} · Published {new Date(cmsArticle.publishedAt).toLocaleDateString('en-IN')}</p>{cmsArticle.body?.length ? <PortableText value={cmsArticle.body as never} /> : <p>This article has been published without body content yet.</p>}<Link className="text-link" href="/insights">← All news & insights</Link></div></article><SiteFooter /></main>;
  }
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 3);
  const datePublished = new Date(article.date).toISOString().slice(0, 10);
  const articleSchema = { '@context': 'https://schema.org', '@type': article.category === 'Company update' ? 'NewsArticle' : 'BlogPosting', articleSection: article.category, headline: article.title, description: article.summary, image: absoluteUrl(article.image), datePublished, dateModified: datePublished, mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`), author: { '@type': 'Organization', name: 'Indian Infotech Editorial Team', url: absoluteUrl('/about-us') }, publisher: { '@type': 'Organization', name: 'Indian Infotech', logo: { '@type': 'ImageObject', url: absoluteUrl('/indian-infotech-logo.png') } } };
  return <main>
    <SiteHeader />
    <StructuredData data={articleSchema} />
    <PageHero eyebrow={`${article.category} · ${article.date}`} title={article.title} description={article.summary} marker="II / ARTICLE" breadcrumbs={[{ label: 'News & insights', href: '/insights' }, { label: article.title }]} path={`/insights/${article.slug}`} />
    <article className="insight-article">
      <div className="insight-article-image"><Image src={article.image} alt={`Illustration for ${article.title}`} fill priority sizes="(max-width: 900px) 100vw, 72vw" /></div>
      <div className="insight-article-body"><p className="insight-byline">By Indian Infotech Editorial Team · Published {article.date}</p>
        {article.researchNote ? <aside className="insight-research-note"><p>Research &amp; scope note</p><span>{article.researchNote}</span></aside> : null}
        {article.keyTakeaways?.length ? <section className="insight-takeaways"><h2>Key takeaways</h2><ul>{article.keyTakeaways.map((point) => <li key={point}>{point}</li>)}</ul></section> : null}
        {article.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p>{section.points ? section.ordered ? <ol>{section.points.map((point) => <li key={point}>{point}</li>)}</ol> : <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}</section>)}
        {article.sources?.length ? <section className="insight-references"><h2>References &amp; further reading</h2><ol>{article.sources.map((source) => <li key={source.url}>{source.url.startsWith('/') ? <Link href={source.url}>{source.title}</Link> : <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a>} <span>{source.publisher} · {source.year}</span></li>)}</ol></section> : null}
        {article.cta ? <aside className="insight-product-cta"><p>{article.cta.eyebrow}</p><span>{article.cta.text}</span><Link href={article.cta.href}>{article.cta.label} ↗</Link></aside> : article.sourceUrl ? <aside><p>Original publication</p><span>This article is an edited overview. Read the original Indian Infotech publication for the complete source material.</span><a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Read original article ↗</a></aside> : null}
        <section aria-labelledby="related-insights-title"><h2 id="related-insights-title">Related insights</h2><div className="route-link-list">{related.map((item) => <Link href={`/insights/${item.slug}`} key={item.slug}>{item.title}<span aria-hidden="true">↗</span></Link>)}</div></section>
        <Link className="text-link" href="/insights">← All news & insights</Link>
      </div>
    </article>
    <SiteFooter />
  </main>;
}
