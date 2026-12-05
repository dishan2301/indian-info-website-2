import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BreadcrumbJsonLd } from '@/components/seo/breadcrumb-jsonld';
import { products } from '../content';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { type Sector, sectorImage, sectors } from './sector-content';
import s from './sector-page.module.css';

export function SectorPage({ slug, sector }: { slug: string; sector: Sector }) {
  const product = products.find(item => item.slug === sector.hardware[0]);
  const [softwareName, softwareHref, softwareDescription] = sector.software;
  const demo = `/contact?industry=${slug}#enquiry`;
  const breadcrumbs = [{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: sector.name, path: `/industries/${slug}` }];

  return <>
    <SiteHeader />
    <main className={s.page} data-industry-sector={slug}>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <nav className={s.breadcrumb} aria-label="Breadcrumb"><Link href="/industries">Industries</Link><span aria-hidden="true">/</span><span aria-current="page">{sector.name}</span></nav>
          <h1>{sector.headline}</h1>
          <p>{sector.summary}</p>
          <div className={s.actions}>
            <Link className={s.primary} href={demo}>Discuss your site <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className={s.secondary} href="#workflow">Explore the workflow <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className={s.heroImage}>
          <Image src={sectorImage(slug)} alt={sector.alt} fill preload sizes="(max-width: 820px) 100vw, 50vw" />
          <figcaption>Illustrative workplace</figcaption>
        </figure>
      </section>

      <section className={s.section} id="workflow" aria-labelledby="workflow-heading">
        <p className={s.kicker}>Workplace workflow</p>
        <h2 id="workflow-heading">{sector.focus}</h2>
        <ol className={s.workflow}>
          {sector.workflows.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ol>
      </section>

      <section className={s.system} aria-labelledby="system-heading">
        <div className={s.section}>
          <p className={s.kicker}>Equipment and software</p>
          <h2 id="system-heading">What to evaluate for your site</h2>
          <div className={s.systemGrid}>
            {product && <article className={s.card}>
              {product.image && <div className={s.productImage}><Image src={product.image} alt={product.name} fill sizes="(max-width: 560px) 130px, 190px" /></div>}
              <div><p className={s.kicker}>Hardware</p><h3>{product.name}</h3><p>{sector.hardware[1]}</p><Link href={`/products/${product.slug}`}>See specifications <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            </article>}
            <article className={s.card}><div><p className={s.kicker}>Software</p><h3>{softwareName}</h3><p>{softwareDescription}</p><Link href={softwareHref}>Explore {softwareName} <ArrowUpRight size={16} aria-hidden="true" /></Link></div></article>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.planning}`} aria-labelledby="pilot-heading">
        <div className={s.pilot}><p className={s.kicker}>Pilot planning</p><h2 id="pilot-heading">Test it on a real shift.</h2><p>{sector.pilot}</p><Link className={s.primary} href={demo}>Plan a site demo <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className={s.notes}>
          <details><summary>{sector.faq[0]}</summary><p>{sector.faq[1]}</p></details>
          <div><p className={s.kicker}>Further reading</p><a href={sector.reference[1]}>{sector.reference[0]} <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
      </section>

      <nav className={`${s.section} ${s.related}`} aria-label="More industries">
        <h2>Explore other industries</h2>
        <ul>{Object.entries(sectors).filter(([key]) => key !== slug).map(([key, item]) => <li key={key}><Link href={`/industries/${key}`}>{item.name} <ArrowUpRight size={15} aria-hidden="true" /></Link></li>)}</ul>
      </nav>
    </main>
    <SiteFooter />
  </>;
}
