import type { SolutionGuideId } from './solution-guide-details';

export type SolutionGuide = {
  id: SolutionGuideId;
  group: 'Workforce operations' | 'Physical access' | 'Workplace services';
  path: string;
  product: { href: string; label: string };
  title: string;
  summary: string;
  visual: string;
  workflow: readonly { title: string; detail: string }[];
  example: { title: string; detail: string };
  exception: { title: string; detail: string };
  decisions: readonly { title: string; detail: string }[];
  demo: string;
  sources: readonly { href: string; title: string }[];
  next: string;
  handoff: readonly { owner: string; record: string }[];
  comparison: readonly { title: string; detail: string }[];
};

export const solutionGuides: readonly SolutionGuide[] = [
  {
    id: 'attendance', group: 'Workforce operations', path: '/attendance-management-software',
    product: { href: '/solutions/attendance-automation', label: 'EasyTime Online attendance automation' },
    title: 'How attendance management software works',
    summary: 'Follow a biometric clock-in from the attendance terminal through shift review, missed-punch correction and approved payroll inputs.',
    visual: 'A factory employee clocks in, a workstation shows a time record, a supervisor reviews a correction and a payroll clerk checks the approved record.',
    workflow: [
      { title: 'Record the punch', detail: 'The worker clocks in at a configured terminal. Keep the original device event and timestamp available for review.' },
      { title: 'Match the shift', detail: 'Review the event against the assigned shift and attendance policy. For an overnight shift, agree which working day owns punches after midnight.' },
      { title: 'Review exceptions', detail: 'An employee reports a missed punch. A manager checks the shift and supporting information before approving a correction or overtime.' },
      { title: 'Prepare payroll inputs', detail: 'Use reviewed attendance totals for the pay period. Confirm employee IDs, the export format and the handoff to payroll.' },
    ],
    example: { title: 'An overnight shift with a missing clock-out', detail: 'A maintenance worker starts work on Monday evening and leaves on Tuesday morning. The morning punch is missing, so the supervisor checks the assigned shift and the worker’s explanation. Once the correction is approved, payroll can review payable time and overtime from the approved attendance record.' },
    exception: { title: 'A punch arrives after the payroll cutoff', detail: 'Ask which team owns the correction when payroll has already started. Agree when a period can be reopened and how a late adjustment is recorded. The raw punch, approval and payroll record should be possible to compare during the demo.' },
    decisions: [
      { title: 'Inventory shifts and devices', detail: 'List each site, shift rotation, overnight rule and existing terminal model. Include the busiest arrival period and who assists if a reader cannot recognise an employee.' },
      { title: 'Define the approval chain', detail: 'Name who reviews missed punches, approved overtime and exceptions while the regular supervisor is away.' },
      { title: 'Bring one sample export', detail: 'Use anonymised rows from your current payroll input. Compare IDs, date formats, payable hours and approval cutoffs during the demo.' },
    ],
    demo: 'Show one normal punch and one corrected overnight shift in EasyTime Online. Open the original event, approval and approved attendance output side by side.',
    sources: [{ href: '/software/easytime-online', title: 'EasyTime Online software' }, { href: '/insights/easytime-cloud-attendance-benefits', title: 'EasyTime cloud attendance overview' }],
    comparison: [
      { title: "Single office or fixed shift", detail: "Start with the existing schedule, one approval owner and one payroll report. Check how attendance is recorded when the normal terminal is unavailable." },
      { title: "Multiple sites or rotating shifts", detail: "Pilot with two different shift patterns and include a worker whose shift crosses midnight. Check that employees, devices and approvers are assigned to the correct site." },
    ],
    handoff: [
      { owner: "Attendance terminal", record: "Original punch time and device event" },
      { owner: "Supervisor and HR", record: "Assigned shift, exception reason and approved correction" },
      { owner: "Payroll team", record: "Approved attendance totals and the agreed employee IDs or export format" },
    ],
    next: 'payroll',
  },
  {
    id: 'payroll', group: 'Workforce operations', path: '/hrms-software',
    product: { href: '/hrms-payroll', label: 'HR and payroll workflows' },
    title: 'How HRMS and payroll work together',
    summary: 'See how employee records, approved attendance and leave reach payroll, and how to check the results before payslips are issued.',
    visual: 'An HR officer sets up an employee, a supervisor hands over approved attendance, a payroll analyst reviews the run and an employee checks a payslip.',
    workflow: [
      { title: 'Set up the employee', detail: 'Prepare the employee master record, joining details, work location and applicable salary structure. Match identifiers across HR, attendance and payroll.' },
      { title: 'Approve period inputs', detail: 'Resolve missing punches, leave, overtime and other inputs before cutoff. Confirm that each item has the right owner and approval.' },
      { title: 'Review the payroll run', detail: 'Compare payable days, earnings and deductions with an anonymised expected worksheet. Investigate discrepancies before finalising.' },
      { title: 'Issue payroll outputs', detail: 'Verify the payslip and any required bank or finance file against the agreed format. Confirm which statutory and finance outputs fit your setup.' },
    ],
    example: { title: 'Review a payroll period before switching systems', detail: 'Take one representative month and include a new joiner, an approved leave request and a shift worker with overtime. Reconcile the expected results against the configured payroll run. Use the differences to check source data, rules and approvals before moving the full workforce.' },
    exception: { title: 'A correction is approved after cutoff', detail: 'Payroll must decide whether the current run can be reopened or the difference belongs in a later adjustment. Ask to see both the approval record and resulting payroll treatment for that decision.' },
    decisions: [
      { title: 'Choose a migration sample', detail: 'Start with representative employee records, pay structures, opening balances and any historical items in scope.' },
      { title: 'Agree cutoffs and ownership', detail: 'Document when attendance and leave close and who can approve changes before the final run.' },
      { title: 'Validate each output', detail: 'Bring sample payslips and finance or bank formats. Confirm reporting requirements and product configuration before go-live.' },
    ],
    demo: 'Use one anonymised employee to trace an approved attendance change into payroll review and explain what happens when the same change arrives after cutoff.',
    sources: [{ href: '/hrms-payroll/core-hris-payroll', title: 'Core HRIS and payroll module' }, { href: '/hrms-payroll/attendance', title: 'Attendance module' }],
    comparison: [
      { title: "Share approved attendance with an existing payroll system", detail: "Confirm the fields, file format, employee identifiers, and who checks rejection or duplication before importing the file." },
      { title: "Run payroll inside the HRMS", detail: "Compare the configured calculations and outputs against a representative payroll period. Check joiners, leave, corrections and deductions before switching." },
    ],
    handoff: [
      { owner: "HR and line managers", record: "Employee master, approved leave and approved attendance" },
      { owner: "Payroll reviewer", record: "Pay period, earnings, deductions and cutoff exceptions" },
      { owner: "Finance and employees", record: "Approved finance or bank file and employee payslips" },
    ],
    next: 'consultation',
  },
  {
    id: 'access', group: 'Physical access', path: '/door-access-control-system',
    product: { href: '/access-control-system', label: 'Indian Infotech access control' },
    title: 'How to plan a door access control system',
    summary: 'Follow a credential check from reader to lock, then decide which permissions, event records and door equipment your site needs.',
    visual: 'A worker presents a card, a controller makes the access decision, the worker passes through and a security operator reviews the event.',
    workflow: [
      { title: 'Present a credential', detail: 'An employee uses a supported card, face or fingerprint reader. Decide how temporary staff and denied reads will be handled.' },
      { title: 'Check permission', detail: 'The system checks whether that person can enter this door during the applicable time window.' },
      { title: 'Control the opening', detail: 'For an approved request, compatible equipment releases the lock. Door-position monitoring, if configured, can tell staff whether it opened or stayed open.' },
      { title: 'Review the outcome', detail: 'Check which details the selected setup records, such as door, credential, timestamp and access decision. Assign someone to review exceptions.' },
    ],
    example: { title: 'A stockroom with a time-based rule', detail: 'A stockroom needs different permissions for stores staff and maintenance workers. List who can enter, during which hours and who approves a temporary exception. Show the chosen rule at the door before rolling it out to other areas.' },
    exception: { title: 'The door stays open after access is granted', detail: 'Ask whether the selected controller and door contact can surface a held-door event. Agree who responds, how it is recorded and how emergency exit works for the actual door.' },
    decisions: [
      { title: 'Make a door schedule', detail: 'Record each opening, door type, frame, exit method, current lock and permitted user groups.' },
      { title: 'Match reader and lock hardware', detail: 'Review communication, power, mounting and compatible controllers for the shortlisted models.' },
      { title: 'Plan emergency behaviour', detail: 'Have the site team confirm egress, manual release, power failure behaviour and any required fire-system interface.' },
    ],
    demo: 'Ask for an approved and a denied entry on the proposed equipment, then review what appears in the event records.',
    sources: [{ href: '/products/i-18', title: 'I-18 access reader' }, { href: '/products/em-lock-600lbs', title: 'EM Lock 600LBS' }],
    comparison: [
      { title: "A standalone controlled door", detail: "Check the available credentials, door and lock compatibility, enrolment process, exit method and who can change access permissions." },
      { title: "Several zones or entrances", detail: "Work from a door schedule and a permission matrix. Confirm how changes are applied, what events are recorded and how an operator reviews exceptions across sites." },
    ],
    handoff: [
      { owner: "Reader", record: "Card or biometric credential presented at a known door" },
      { owner: "Controller and door equipment", record: "Permission decision, lock action and door position where configured" },
      { owner: "Security operator", record: "Event log and follow-up for denied access or a held door" },
    ],
    next: 'interlock',
  },
  {
    id: 'entrance', group: 'Physical access', path: '/insights/entrance-control-site-planning',
    product: { href: '/entrance-control-system', label: 'Entrance control systems' },
    title: 'How to plan a factory or campus entrance',
    summary: 'Compare pedestrian lanes, turnstiles and boom barriers using peak traffic, accessible routes and the checks your gate team performs.',
    visual: 'Workers and a delivery vehicle arrive, take separate guarded lanes, complete checks and pass through their respective gates.',
    workflow: [
      { title: 'Observe peak arrivals', detail: 'Count staff, visitors and vehicles during the busiest shift overlap. Record where each group queues and how long verification takes.' },
      { title: 'Separate routes', detail: 'Plan a pedestrian route and an appropriate vehicle lane. Include an accessible path and somewhere to resolve exceptions clear of normal traffic.' },
      { title: 'Verify entry', detail: 'Define which lane uses a compatible reader and which requires a guard check. Keep a clear route for a walk-in visitor or delivery with incomplete details.' },
      { title: 'Pass and monitor', detail: 'Test the chosen barrier with expected traffic. Review supervision, safety inputs and approved emergency opening behaviour with the installer.' },
    ],
    example: { title: 'A factory shift starts as a delivery arrives', detail: 'Employees need a steady pedestrian flow while the driver needs a delivery check. Map them separately so the driver’s authorization process doesn’t hold the staff queue. Compare a flap or turnstile lane for pedestrians with a boom barrier sized for the vehicle route.' },
    exception: { title: 'A visitor arrives without approval', detail: 'Have security direct the visitor to a staffed checkpoint where the host can be contacted. Check that waiting visitors do not obstruct an accessible route, exit or active vehicle lane.' },
    decisions: [
      { title: 'Bring measurements', detail: 'Record lane dimensions, peak arrivals, queue space and vehicle turning paths. Include evidence such as a site sketch or approved site photographs.' },
      { title: 'Compare operating conditions', detail: 'Check weather protection, civil works, electrical and network access, supervision and compatibility with selected readers.' },
      { title: 'Agree acceptance tests', detail: 'Include peak throughput, an accessible route, a denied entry and site-approved emergency behaviour.' },
    ],
    demo: 'Walk through an employee, a walk-in and a delivery vehicle as three separate arrival cases. Confirm the operator’s next step for each.',
    sources: [{ href: '/products/fbl-200', title: 'FBL-200 flap barrier' }, { href: '/products/cmp-200', title: 'CMP-200 vehicle boom barrier' }],
    comparison: [
      { title: "Flap barrier or tripod turnstile", detail: "Compare throughput, supervision, credential presentation and clear passage. Plan an accessible route based on the actual people using the entrance." },
      { title: "Full-height turnstile or vehicle boom barrier", detail: "A full-height turnstile addresses a different pedestrian boundary than a boom barrier. Use vehicle length, turning space and separation from pedestrians to review a vehicle lane." },
    ],
    handoff: [
      { owner: "Security desk", record: "Authorised arrivals, delivery details and visitor instructions" },
      { owner: "Lane reader or guard", record: "Verification result and the signal to allow passage" },
      { owner: "Entrance operator", record: "Passage, queue and exceptions that need staff attention" },
    ],
    next: 'visitor',
  },
  {
    id: 'visitor', group: 'Physical access', path: '/visitor-management-system',
    product: { href: '/solutions/visitor-management', label: 'EasyVisit visitor management' },
    title: 'How a visitor management system works',
    summary: 'Follow a visitor from reception through host approval, photo badge issuance and checkout, with the information the host and security team need.',
    visual: 'A supplier registers at reception, receives a badge, meets the host and returns the badge before leaving.',
    workflow: [
      { title: 'Register the arrival', detail: 'Reception finds the scheduled appointment or creates a walk-in record. Collect the details and ID evidence required by site policy.' },
      { title: 'Approve and badge', detail: 'Send the request to the host. Once approved, issue a photo badge or follow the agreed visitor credential process.' },
      { title: 'Meet the host', detail: 'Security checks the pass and records entry. The host or escort takes responsibility for the areas and activities agreed for the visit.' },
      { title: 'Check out', detail: 'Record departure and collect reusable passes. Review active visit records against what happened at reception.' },
    ],
    example: { title: 'A supplier arrives for a scheduled meeting', detail: 'Reception verifies the appointment and records their arrival. The host approves and reception prints the badge. When the meeting ends, the supplier returns to reception and the visit is closed, leaving arrival and departure records for review.' },
    exception: { title: 'The host is unavailable', detail: 'Decide whether reception can contact a backup approver, reschedule, or ask the visitor to wait in a staffed area. Confirm how an unfinished request appears in the visitor records.' },
    decisions: [
      { title: 'List reception roles', detail: 'Write down who approves visitors, who prints passes and who checks out guests at each entry point.' },
      { title: 'Plan locally hosted records', detail: 'EasyVisit uses an on-premises SQL Server setup. Confirm network access, retention, backup ownership and who can access visitor details.' },
      { title: 'Check optional equipment', detail: 'Confirm whether you need a self-check-in kiosk or an entrance device integration. Review exact hardware and notification gateways during setup.' },
    ],
    demo: 'Run a scheduled visit and a walk-in in EasyVisit. Ask the operator to show which visitors are on site, then check one out and review the record.',
    sources: [{ href: '/software/visitor-management', title: 'EasyVisit software overview' }],
    comparison: [
      { title: "Staffed reception", detail: "Give reception a clear process for invite lookup, walk-ins, host approval, badge issue and checkout. Confirm how the team can retrieve a visit record later." },
      { title: "Optional kiosk or access-device connection", detail: "Check who helps an unapproved visitor, which devices and services are compatible, and what happens if a notification or connection is delayed." },
    ],
    handoff: [
      { owner: "Reception", record: "Appointment or walk-in record and visitor details" },
      { owner: "Host and security", record: "Approval decision and badge or reception handoff" },
      { owner: "On-site EasyVisit server", record: "Visit status and check-in or checkout records on the local SQL Server" },
    ],
    next: 'entrance',
  },
  {
    id: 'interlock', group: 'Workplace services', path: '/insights/biometric-access-control-door-interlock-design',
    product: { href: '/solutions/door-interlock-system', label: 'Indian Infotech door interlock system' },
    title: 'How a door interlock works in an airlock',
    summary: 'See how door-position feedback keeps connected doors from opening together and what to verify for a cleanroom or controlled entrance.',
    visual: 'Four stages show use of the first airlock doorway, both door positions checked, and passage through the second doorway.',
    workflow: [
      { title: 'Request Door A', detail: 'The person requests entry at the first door using the configured method. The controller checks the connected door’s position.' },
      { title: 'Release Door A', detail: 'During normal operation, the controller can release Door A when Door B is confirmed closed and the release conditions are met.' },
      { title: 'Confirm Door A closed', detail: 'After passage, a door-position input confirms whether Door A has closed. If its state remains open, normal release of Door B remains blocked.' },
      { title: 'Evaluate Door B', detail: 'The controller can consider the request for Door B once Door A is confirmed closed. Site-approved emergency and power-loss behaviour are configured separately.' },
    ],
    example: { title: 'Two doors separating a cleanroom from a corridor', detail: 'The airlock gives staff a controlled transition. Sequenced opening helps maintain separation while the facility’s ventilation system manages pressure. Indian Infotech’s datasheet lists 2-, 3-, 4-, 6- and 8-door configurations. Choose the panel and sequence from the actual door groups, including the IND201DL, IND401DL or IND801DL where appropriate.' },
    exception: { title: 'Door A stays open', detail: 'During normal sequencing, a request for Door B remains blocked until the configured door input confirms closure. Ask the installer which LED status, alarm or operator response applies to the site and how emergency release is tested.' },
    decisions: [
      { title: 'Map connected door groups', detail: 'Identify which doors must be mutually interlocked and how staff enter and exit in routine operation.' },
      { title: 'Confirm equipment and inputs', detail: 'Review controller model, locks, door contacts, request buttons, power and required interfaces against the datasheet.' },
      { title: 'Test the agreed sequence', detail: 'Have qualified personnel agree and witness normal operation, held-door behaviour, power restoration and site-approved emergency egress.' },
    ],
    demo: 'Ask the installer to demonstrate the approved two-door sequence and show the result when one door is held open. Review emergency behaviour separately with the responsible site team.',
    sources: [{ href: '/product-pdfs/door-interlock-system.pdf', title: 'Indian Infotech door interlock datasheet' }, { href: 'https://csrc.nist.gov/pubs/sp/800/116/r1/final', title: 'NIST risk-based access design reference' }, { href: 'https://csrc.nist.gov/pubs/sp/800/92/final', title: 'NIST log management reference' }],
    comparison: [
      { title: "One controlled door", detail: "Review reader, lock and egress requirements with the site team. A permission check governs entry to that opening." },
      { title: "A group of interlocked doors", detail: "Define which doors share a release constraint and which sensor confirms each closed state. Agree how the configured group behaves during normal and emergency use." },
    ],
    handoff: [
      { owner: "Door contacts and request devices", record: "Door-position feedback and the request to enter" },
      { owner: "Interlock controller", record: "Configured door group and conditions for the next release" },
      { owner: "Locks and site team", record: "Release decision and LED status. Confirm any additional alarm or fire interface separately." },
    ],
    next: 'access',
  },
  {
    id: 'canteen', group: 'Workplace services', path: '/canteen-management-system',
    product: { href: '/solutions/canteen-operations', label: 'Easy Canteen' },
    title: 'How to set up a workplace canteen system',
    summary: 'Plan meals and serving rules in Easy Canteen, then follow a counter transaction through consumption review and catering reconciliation.',
    visual: 'A manager prepares the menu, a worker checks in at a meal counter, a caterer serves the meal and finance reviews the meal records.',
    workflow: [
      { title: 'Plan menus and service', detail: 'Create site, vendor, meal and item records. Use menu calendars, timing rules, holidays, serving rules and pre-order schedules to plan availability.' },
      { title: 'Check the meal request', detail: 'Use the configured identification method and review what the employee or guest can claim during the serving window. Apply the approved pricing and subsidy rules.' },
      { title: 'Serve and record', detail: 'Use the chosen order flow and configured equipment, such as kiosks, displays or printers. Record the meal under the selected payment arrangement.' },
      { title: 'Review and reconcile', detail: 'Compare recorded consumption and charges with the vendor’s report. Confirm finance approval, export formats and any payroll or ERP workflow before rollout.' },
    ],
    example: { title: 'Two shifts share a canteen and use different meal windows', detail: 'The canteen administrator prepares the menu calendar and serving times. A worker claims a meal in the designated window, the counter records it, and the vendor and finance team review the totals. In a prepaid arrangement, the charge comes from the balance. In a postpaid arrangement, charges are reviewed later under the agreed billing process.' },
    exception: { title: 'The caterer’s meal count differs from the report', detail: 'Start with the site, meal period and vendor. Compare transaction records with the caterer’s report and agree who reviews exceptions before settlement. Ask how corrections and export revisions work for your configuration.' },
    decisions: [
      { title: 'List sites, people and vendors', detail: 'Record the canteen locations, companies, departments, employee and guest categories, and the vendor responsible for each site.' },
      { title: 'Bring the menu and counter rules', detail: 'Include meals, item lists, pre-order rules, service windows, holidays and the kiosks, displays or printers you already use.' },
      { title: 'Define the finance handoff', detail: 'Agree the payment mode and show which consumption and charge reports are needed. Confirm payroll or ERP deductions and DMS sync for the selected setup.' },
    ],
    demo: 'Ask to see a meal item and service window configured in Easy Canteen. Follow one recorded meal into the consumption report and check who reviews the charge.',
    sources: [{ href: '/software/canteen-management/specification', title: 'Easy Canteen specification summary' }],
    comparison: [
      { title: "Prepaid balance", detail: "Confirm where the balance is maintained, when charges are recorded, and how counter staff handle a disputed or incorrect entry." },
      { title: "Postpaid or payroll review", detail: "Agree when charges are closed, which employee identifiers appear in the report, and who approves the final figures. Confirm the required payroll or ERP exchange for the chosen setup." },
    ],
    handoff: [
      { owner: "Canteen administrator", record: "Configured menu, time window, prices, serving rules and vendor" },
      { owner: "Counter operator", record: "Employee or guest check and recorded meal transaction" },
      { owner: "Finance and caterer", record: "Reviewed consumption and employee charges. Confirm payroll or ERP output for the deployment." },
    ],
    next: 'consultation',
  },
  {
    id: 'consultation', group: 'Workplace services', path: '/insights/solution-consultation-site-brief',
    product: { href: '/contact#enquiry', label: 'Book a solution consultation' },
    title: 'How to prepare a workplace systems site brief',
    summary: 'Give HR, security, facilities and finance one brief for discussing attendance, access, visitors, canteen operations and the equipment you already use.',
    visual: 'Department leads gather requirements, a site engineer surveys a doorway, stakeholders agree the scope and an installer runs an acceptance test.',
    workflow: [
      { title: 'Gather requirements', detail: 'Write the problem to solve, who owns it, and what happens during a busy shift at each site.' },
      { title: 'Walk the site', detail: 'Map doors, gates, reception and counters. Bring existing device models, network constraints and required reports.' },
      { title: 'Agree the scope', detail: 'Name which software, hardware, approval rules, outputs and integrations are in the first phase. Record what needs technical confirmation.' },
      { title: 'Pilot and hand over', detail: 'Test real scenarios with the responsible staff. Record acceptance criteria, training needs and the support contact before expanding.' },
    ],
    example: { title: 'A completed example brief for a two-shift factory', detail: 'HR needs to review missed punches before payroll cutoff. Security wants a separate path for deliveries and one backup visitor approver. Facilities will bring the gate plan and reader model numbers. The caterer will supply meal windows and consumption reports. Pilot one gate and one shift before agreeing a wider rollout.' },
    exception: { title: 'An existing device may need to be retained', detail: 'Add the model, connection, condition and required function to the brief. Ask the technical team to verify compatibility and record the fallback if reuse does not fit the proposal.' },
    decisions: [
      { title: 'HR and payroll', detail: 'Provide shift patterns, exception ownership, payroll cutoff and a sample of required output fields.' },
      { title: 'Security and facilities', detail: 'Provide entry points, peak traffic, visitor approval rules, access zones, accessible routes and existing equipment.' },
      { title: 'Canteen and finance', detail: 'Provide meal windows, vendors, entitlement rules, payment method and reports to reconcile.' },
    ],
    demo: 'Pick one normal case, one exception and one output to check for each proposed system. Agree the pilot site and who signs off each result.',
    sources: [{ href: '/solution-builder', title: 'Build a site requirements brief' }, { href: '/resources/procurement', title: 'Procurement and evaluation guidance' }],
    comparison: [
      { title: "A first conversation", detail: "Bring the problem, location count, current process and one example of a failure. Identify the person who can approve changes to the workflow." },
      { title: "A scoped pilot or quote", detail: "Provide site drawings, device models, required outputs and acceptance tests. Confirm the proposed equipment, configuration, deployment responsibilities and support scope." },
    ],
    handoff: [
      { owner: "Department owners", record: "Requirements, measures of success and questions to resolve" },
      { owner: "Site and solution team", record: "Equipment inventory, site constraints and agreed pilot scope" },
      { owner: "Buyer and installer", record: "Acceptance results, open items and support ownership" },
    ],
    next: 'attendance',
  },
];

export function guideAsset(guide: SolutionGuide, kind: 'scene' | 'workflow') {
  return `/generated/guides/${guide.id}-${kind}.webp`;
}
