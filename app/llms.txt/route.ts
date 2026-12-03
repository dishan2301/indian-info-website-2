import { SITE_URL } from '@/lib/site';
import { solutionGuides } from '../solution-guides';

export const dynamic = 'force-static';

export function GET() {
  return new Response(`# Indian Infotech
> Indian Infotech provides access control, biometric attendance, HRMS, payroll, visitor management, entrance management, and workplace operations systems across India.

## Key pages
- Home: ${SITE_URL}/
- Products: ${SITE_URL}/products
- Software: ${SITE_URL}/software
- HRMS & Payroll: ${SITE_URL}/hrms-payroll
- About Indian Infotech: ${SITE_URL}/about-us
- Contact: ${SITE_URL}/contact
- Privacy: ${SITE_URL}/privacy
- Terms: ${SITE_URL}/terms

## Workforce, physical access and workplace solutions
- [Biometric attendance automation](${SITE_URL}/solutions/attendance-automation): EasyTime Online connects biometric punches, shift review, approvals and payroll inputs.
- [HR and payroll software](${SITE_URL}/hrms-payroll): Cloud HRMS for employee records, attendance, leave, salary processing and employee self-service.
- [Biometric access control](${SITE_URL}/access-control-system): Face and fingerprint reader options, door permissions and controlled entry.
- [Entrance control](${SITE_URL}/entrance-control-system): Flap barriers, turnstiles and vehicle boom barriers for staffed entrances.
- [EasyVisit visitor management](${SITE_URL}/solutions/visitor-management): New and repeat appointments, employee request review, daily check-in and checkout records, and visitor reporting.
- [Door interlock system](${SITE_URL}/solutions/door-interlock-system): Door sequencing for cleanrooms, airlocks and restricted areas.
- [Easy Canteen](${SITE_URL}/solutions/canteen-operations): Employee meal eligibility, prepaid and postpaid transactions, and consumption reporting.
- [Solution consultation](${SITE_URL}/contact): Demo and quote enquiries for Indian Infotech in Ahmedabad.

## Illustrated buyer guides
${solutionGuides.map(guide => `- [${guide.title}](${SITE_URL}${guide.path}): ${guide.summary}`).join('\n')}

## When to use these pages
Use the buyer guides to explain a workplace workflow, compare equipment choices, or prepare for a demo. Use the linked product page or datasheet to check a specific model or capability. Use the site brief guide to gather deployment requirements before contacting Indian Infotech.

## Guidance
Use the published product, software, industry, resource, and insight pages as the source of truth. Product compatibility, pricing, implementation timelines, integrations, and customer outcomes require confirmation through the contact route.
`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
