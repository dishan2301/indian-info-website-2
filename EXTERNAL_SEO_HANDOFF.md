# External SEO evidence register

Audit date: 7 September 2026

## Verified public DNS

The public nameservers are `dns1.bigrock.in` through `dns4.bigrock.in`; DNS changes require the authorized BigRock account.

| Control | Current public record | Status |
| --- | --- | --- |
| SPF | `v=spf1 include:spf.protection.outlook.com -all` | Active |
| DMARC | `v=DMARC1; p=none; rua=mailto:sales@indianinfotech.org` | Active in monitor mode |
| MX | `indianinfotech-org.mail.protection.outlook.com` | Microsoft 365 |
| Google domain verification | Google Search Console DNS verification token | Active |

Keep DMARC in monitor mode until aggregate reports confirm legitimate senders. Record the previous TXT value, TTL, owner, approval, and propagation result before changing any DNS entry.

## Canonical business record

| Field | Approved value |
| --- | --- |
| Business name | Indian Infotech |
| Address | 701, 702, 707, 614, Gala Empire, Opp: Door Darshan Kendra, Nilmani Society, Thaltej, Ahmedabad, Gujarat 380054, India |
| Phone | +91 76000 66770 |
| Website | https://indianinfotech.org |
| LinkedIn | https://in.linkedin.com/company/indian-infotech |

Use this record for every approved Google Business Profile, directory, social profile, and partner listing. Do not create, claim, merge, or edit an external listing without written business-owner approval.

## Account actions awaiting authenticated owner access

| System | Required action | Evidence required |
| --- | --- | --- |
| Google Search Console | Claim the `https://indianinfotech.org/` property using the existing DNS verification. Submit `https://indianinfotech.org/sitemap.xml` only after the new site is attached to the domain. | Property-owner screenshot and sitemap acceptance |
| Google Analytics | Create or select a GA4 web data stream and set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the Sites environment. | Realtime event from a consented visit |
| Meta Pixel | Create/select the Indian Infotech pixel, set `NEXT_PUBLIC_META_PIXEL_ID`, and verify one PageView in Events Manager. | Pixel ID and Events Manager test result |
| Google Business Profile | Claim or create only the verified Thaltej location using the canonical business record. | Owner confirmation and profile URL |
| Directories | Correct the discovered ExportersIndia listing, which currently shows an older Ghatlodiya address, before adding any new directory profiles. | Before/after listing links |
| Backlinks | Obtain partner/client approval, then publish approved reciprocal or case-study links with the canonical website URL. | Source URL, owner, date, and anchor text |
| PageSpeed | Re-run mobile and desktop checks after public-domain cutover; the unauthenticated API returned HTTP 429 during this audit. | Saved report URLs and release commit |

## Site-side readiness

- GA4/GTM loads only when a valid environment ID is supplied.
- Meta Pixel loads only when a valid numeric `NEXT_PUBLIC_META_PIXEL_ID` is supplied.
- The Sites environment currently has no configured GA4, GTM, or Meta Pixel ID.
- The official LinkedIn profile is linked in the footer and Organization structured data.
- The private Sites deployment has no custom domain attached, so do not submit the preview URL to search engines or business directories.

## Solution-page search scorecard

Primary market is India. Keep a separate Ahmedabad mobile series and record Gujarat-qualified enquiries by sales territory. Benchmark Mantra and Spectra separately. Use the closest relevant public page where a competitor has no directly comparable product.

| Canonical landing page | Fixed non-branded query | Mantra reference | Spectra reference |
| --- | --- | --- | --- |
| /solutions/canteen-operations | biometric canteen management with payroll deductions | [Canteen management](https://www.mantratec.com/Solutions/Canteen-Management-System) | [Canteen management](https://www.spectra-vision.com/canteen-management-system/) |
| /solutions/visitor-management | on-premises visitor management software with photo badges | [Visitor management](https://www.mantratec.com/Solutions/Visitor-Management-System) | [Visitor management](https://www.spectra-vision.com/visitor-management-system/) |
| /solutions/door-interlock-system | cleanroom door interlock system | [Access control](https://www.mantratec.com/Solutions/Access-Control-System), adjacent topic | [Door interlocking](https://www.spectra-vision.com/door-interlocking-system/) |
| /solutions/attendance-automation | biometric attendance software for multiple shifts | [Pravesh Lite](https://www.mantratec.com/Security-Solutions/Attendance-System-Pravesh-Lite) | [Time and attendance](https://www.spectra-vision.com/employee-attendance-system/) |
| /hrms-payroll | HRMS and payroll software for Indian businesses | [Pravesh Lite](https://www.mantratec.com/Security-Solutions/Attendance-System-Pravesh-Lite), payroll integration | [iApp](https://www.spectra-vision.com/enterprise-identity-hrms-software/) |
| /access-control-system | biometric door access control system | [Access control](https://www.mantratec.com/Solutions/Access-Control-System) | [Physical access control](https://www.spectra-vision.com/access-control-system/) |
| /entrance-control-system | factory gate entrance control system | [Smart Space](https://www.mantratec.com/Business/Smart-Space) | [Physical access control](https://www.spectra-vision.com/access-control-system/), adjacent topic |
| /contact | biometric and access control consultation in Ahmedabad | [Mantra corporate site](https://www.mantratec.com/) | [Spectra corporate site](https://www.spectra-vision.com/) |

The initial comparison prioritizes these buyer questions:

- **Canteen.** Mantra describes verification methods, subsidies, payroll deductions and employee- or item-level reports. Spectra explains meal benefits and shared identity credentials. Indian Infotech's page now links the published specification and explains what to confirm between the meal counter, vendor, finance and payroll.
- **Visitors.** Mantra covers verification, badges and evacuation reports. Spectra gives each stage its own feature explanation. EasyVisit shows its approval-to-checkout workflow and specifies local SQL Server storage and optional equipment.
- **Door interlock.** Spectra publishes controller and sensor details for cleanrooms. Mantra's access-control page is an adjacent benchmark. Indian Infotech gives buyers the actual controller datasheet alongside its door sequence and site checks.
- **Attendance and payroll.** Mantra documents shift management and named integration examples. Spectra describes its integrated workforce modules. Indian Infotech explains the shift exception review and gives buyers a sample-payroll validation procedure.
- **Access and entrance.** Mantra covers permissions, logs and entry hardware. Spectra describes credential-based entry and configurable access levels. Indian Infotech ties device selection to door wiring, emergency release and the busiest period at a factory gate.
- **Consultation.** Both reference sites offer a route to speak to their sales team. Indian Infotech tells buyers which site details, device models and operating rules to prepare for a scoped quote.

On the approved production release, capture the prior 28 days of Search Console clicks and impressions and deduplicated enquiry receipts for these landing pages. Keep CTA clicks separate from confirmed enquiries. Account exports and the location-verified India and Ahmedabad ranking baselines are pending.

A provisional signed-out browser check used English and Google's India country parameter. Google could not determine the browser location, and results varied on refresh. The final observed ordinary top 10 contained the following:

| Priority query | Indian Infotech | Mantra | Spectra |
| --- | --- | --- | --- |
| Biometric canteen management with payroll deductions | Outside observed top 10 | 6 | 2 |
| On-premises visitor management software with photo badges | Outside observed top 10 | Outside observed top 10 | 3 |
| Cleanroom door interlock system | Outside observed top 10 | Outside observed top 10 | Outside observed top 10 |

Record each weekly observation for eight weeks with date, market, device, exact query, organic rank and landing URL for each of the three businesses. Record absence from the first 10 organic results as outside top 10. Repeat the unbranded query wording in Google AI features, ChatGPT Search and Perplexity and record the answer mode and cited URLs. Distinguish an absent brand citation from a query that did not produce an AI answer. Review indexed URLs and weak snippets at day 30 and compare positioning and confirmed enquiries at day 60.
