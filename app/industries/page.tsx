import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/site';
import { SiteFooter } from '../_components/site-footer';
import { SiteHeader } from '../_components/site-header';
import { industryProfiles } from '../content';
import { IndustryCustomerLogos } from './industry-customer-logos';
import { sectorImage, sectors } from './sector-content';
import { industryStudies } from './research/content';
import s from '../_components/solution-detail.module.css';
import i from './research/industry-study.module.css';

export const metadata: Metadata = createPageMetadata({ title: 'Industry Guides: Workforce, Devices & Access Systems', description: 'Explore workforce attendance, site access and visitor workflows for pharma, chemical, textiles, manufacturing, service providers, engineering and food processing.', path: '/industries' });

export default function IndustriesPage() {
  return <><SiteHeader /><main className={`${s.page} ${i.page}`} data-industry-directory>
    <section className={`${s.section} ${i.directoryHero}`}><nav className={s.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Industries</span></nav><h1>Industries we serve</h1><p>Explore how attendance, access control and visitor management fit the way your workplace runs.</p></section>
    <section className={`${s.section} ${s.tint}`}>
      <div className={i.directoryHeading}><h2>Explore your industry</h2></div>
      <div className={i.directoryGrid}>{Object.entries(sectors).map(([slug, sector]) => <article className={s.product} key={slug}>
        <Link className={i.directoryImage} href={`/industries/${slug}`} aria-label={`Explore ${sector.name}`}><Image src={sectorImage(slug)} alt={sector.alt} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw" /></Link>
        <div className={s.productBody}><h2>{sector.name}</h2><p>{sector.summary}</p><Link href={`/industries/${slug}`}>Explore {sector.name} ↗</Link></div>
      </article>)}</div>
    </section>
    <IndustryCustomerLogos />
    <section className={s.section}><h2>Other industries</h2><div className={i.otherIndustries}>{industryProfiles.filter(profile => !Object.hasOwn(sectors, profile.slug)).map(profile => <Link href={`/industries/${profile.slug}`} key={profile.slug}>{industryStudies[profile.slug]?.name ?? profile.name} ↗</Link>)}</div></section>
    <section className={s.section}><div className={s.cta}><div><h2>Plan attendance and access for your site.</h2><p>Share your layout, shift patterns, entry points and existing systems so we can work through the right setup with you.</p></div><Link className={s.primary} href="/contact#enquiry">Discuss your environment ↗</Link></div></section>
  </main><SiteFooter /></>;
}
