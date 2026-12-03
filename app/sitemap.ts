import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { hrmsModules, industryProfiles, products, softwarePlatforms, solutionProfiles } from './content';
import { insights } from './insights/content';
import { seoLandingPages } from './seo-landing-content';
import { approvedCaseStudies } from './proof-content';

const routes = ['', '/platform', '/products', '/compare', '/software', '/solutions', '/contract-labour-management', '/industries', '/technologies', '/engineering', '/integrations', '/developers', '/developers/integration-reference', '/knowledge', '/resources', '/resources/procurement', '/insights', '/support', '/case-studies', '/case-studies/contribute', '/testimonials', '/partners', '/academy', '/certification', '/trust', '/trust/security', '/trust/responsible-disclosure', '/trust/quality-policy', '/company', '/about-us', '/contact', '/solution-builder', '/privacy', '/cookies', '/terms'];
const productCategoryRoutes = [...new Set(products.map((product) => product.family))].map((family) => family.toLowerCase().replace(/\s+/g, '-'));

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/platform' || route === '/products' ? 0.9 : 0.7,
  }));
  const productRoutes = products.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  const productCategoryEntries = productCategoryRoutes.map((slug) => ({ url: `${SITE_URL}/products/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8 }));
  // /software/canteen-management redirects; only list its final solution URL.
  const softwareRoutes = softwarePlatforms.filter((software) => software.slug !== 'canteen-management').map((software) => ({
    url: `${SITE_URL}/software/${software.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  const hrmsRoutes = hrmsModules.map((module) => ({
    url: `${SITE_URL}/hrms-payroll/${module.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));
  // These planning records are linked from industry guidance, but they are not
  // public /solutions routes. Keep the sitemap limited to pages that return 200.
  const solutionRoutes = solutionProfiles
    .filter((item) => !['multi-location-attendance', 'physical-access-control', 'entrance-management'].includes(item.slug))
    .map((item) => ({ url: `${SITE_URL}/solutions/${item.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 }));
  const industryRoutes = industryProfiles.map((item) => ({ url: `${SITE_URL}/industries/${item.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 }));
  const insightRoutes = insights.map((item) => ({ url: `${SITE_URL}/insights/${item.slug}`, lastModified: new Date(item.date), changeFrequency: 'monthly' as const, priority: 0.7 }));
  const landingRoutes = seoLandingPages.map((item) => ({ url: `${SITE_URL}/${item.slug}`, changeFrequency: 'monthly' as const, priority: 0.9 }));
  const caseStudyRoutes = approvedCaseStudies.map((item) => ({ url: `${SITE_URL}/case-studies/${item.slug}`, changeFrequency: 'monthly' as const, priority: 0.75 }));
  return [...staticRoutes, ...landingRoutes, ...productCategoryEntries, ...productRoutes, ...softwareRoutes, { url: `${SITE_URL}/hrms-payroll`, changeFrequency: 'monthly' as const, priority: 0.85 }, ...hrmsRoutes, ...solutionRoutes, ...industryRoutes, ...insightRoutes, ...caseStudyRoutes];
}
