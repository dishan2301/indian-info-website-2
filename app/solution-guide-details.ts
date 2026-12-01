export const guideDetails = {
  attendance: {
    title: 'From a raw punch to payroll-ready attendance',
    stages: ['Set up employee IDs, sites and shifts', 'Capture punches at the terminal', 'Match punches to the roster', 'Review missing punches and overtime', 'Approve and lock attendance', 'Reconcile the payroll export'],
    systems: ['Attendance terminal', 'EasyTime Online', 'Supervisor review', 'Payroll'],
    topics: [
      ['Shift rules and overnight work', 'An overnight shift can start on Monday and finish on Tuesday. Ask how the attendance date is assigned, how grace periods are applied and whether the same rules work on holidays. Use a fixed shift, an overnight shift and a roster change in the same demo so the report exposes any inconsistent rules.'],
      ['Raw punches and manual corrections', 'Keep the original clock time available when supervisors correct a missed punch. Ask for the edited time, reason, approver and approval date. If a branch loses connectivity, verify which devices can retain punches and how delayed or duplicate events are handled when the connection comes back.'],
      ['Reports for HR and payroll', 'HR needs an exception list for missing punches, leave conflicts and unapproved overtime. Payroll needs a summary by employee and pay period. Compare the approved totals against the export using employee ID, paid days and overtime hours. Confirm the file format with the payroll team before rollout.'],
    ],
    tests: [['Overnight shift with a punch after midnight', 'One shift appears under the agreed attendance date.'], ['Missing checkout corrected after approval', 'The original punch and correction history remain reviewable.'], ['A payroll export is run twice', 'The two exports contain the same approved rows and totals.']],
    references: [['Spectra employee attendance system', 'https://www.spectra-vision.com/employee-attendance-system/'], ['Mantra Pravesh attendance system', 'https://www.mantratec.com/Security-Solutions/Attendance-System-Pravesh-Lite']],
  },
  payroll: {
    title: 'How changes make it into a payroll run',
    stages: ['Create the employee record', 'Assign pay and leave policies', 'Collect attendance and leave', 'Approve adjustments', 'Review payroll totals', 'Release payslips', 'Log corrections for the next run'],
    systems: ['Employee and HR records', 'Approved attendance and leave', 'Payroll calculation', 'Payslips and finance'],
    topics: [
      ['Joining dates and employee records', 'Capture the joining date, location, reporting manager and salary structure before the first payroll run. Use one employee who joins mid-month and one who transfers to a different cost centre. Decide which dates payroll should use and who is authorised to correct each field.'],
      ['Cutoffs and late changes', 'Show how approved leave, attendance, overtime and one-time adjustments reach payroll. Ask HR to define what happens when an approval arrives after cutoff. Agree who can reopen a run, whether late items roll forward and how payroll will document an adjustment.'],
      ['Payroll review and employee access', 'Reconcile gross pay, deductions and net pay for a sample group before release. Compare the payroll register, payslips and finance totals. Confirm which reports and statutory outputs the quoted package covers and who can view them. Request a demo with your own pay components and anonymised records.'],
    ],
    tests: [['An employee joins halfway through a pay period', 'The draft shows the agreed proration and payable days.'], ['Leave arrives after payroll cutoff', 'The change follows the approved correction or carry-forward process.'], ['Finance reconciles the sample run', 'Individual net pay adds up to the payment total.']],
    references: [['Spectra enterprise identity and HRMS', 'https://www.spectra-vision.com/enterprise-identity-hrms-software/'], ['Mantra attendance and payroll integration reference', 'https://www.mantratec.com/Security-Solutions/Attendance-System-Pravesh-Lite']],
  },
  access: {
    title: 'Who can open each door, and when',
    stages: ['Survey the doors', 'Issue a credential', 'Assign access by role and schedule', 'Authenticate at the reader', 'Review access and alarms', 'Update or revoke permissions'],
    systems: ['Credential and reader', 'Door controller and hardware', 'Access management software', 'Security operator'],
    topics: [
      ['Permissions and credential lifecycle', 'Start with a door list and user groups for employees, contractors and visitors. Record which doors each group can use and at what times. Confirm which card or biometric readers are compatible with the proposed controllers. Include a lost credential and an employee departure in the demo.'],
      ['Door events and operator response', 'An access grant records a permission decision. A door position sensor can provide a separate signal that the door actually opened or stayed open. Ask which events your exact hardware reports, where guards see them and how an operator records what happened.'],
      ['Continuity and handover', 'Agree how a door should behave during a network or power interruption and confirm the design with the site team and qualified installers. At handover, request a door register with controller, reader, credential type, assigned operator and service owner. Have IT and facilities approve the responsibilities.'],
    ],
    tests: [['A contractor tries a door outside the approved access schedule', 'The attempt is handled according to policy and recorded.'], ['Security revokes a lost card', 'The old card is rejected across the affected doors within the agreed window.'], ['A door is held open during an authorised test', 'The configured alarm appears and reaches the responsible operator.']],
    references: [['Spectra access control system', 'https://www.spectra-vision.com/access-control-system/'], ['Mantra access control system', 'https://www.mantratec.com/Solutions/Access-Control-System']],
  },
  entrance: {
    title: 'How people and vehicles move through the site',
    stages: ['Separate pedestrian and vehicle approaches', 'Verify employee credentials', 'Route unregistered visitors to reception', 'Check deliveries at the guard station', 'Monitor queues and exceptions', 'Record departures and review peak traffic'],
    systems: ['Pedestrian lane and vehicle gate', 'Readers and lane controls', 'Guard station and reception', 'Access and visitor records'],
    topics: [
      ['Lane sizing and queues', 'Count arrivals in the busiest 15 minutes and time one normal entry and one entry that needs help. Include inbound and outbound traffic if shifts overlap. Place the queue where it can wait without blocking a driveway, emergency route or the accessible entrance.'],
      ['Employee, visitor and delivery routes', 'Regular employees may use a credential lane while visitors and deliveries need space for checks. Map all three routes on the site plan. Establish where a driver waits for clearance, how a host escorts a visitor and how the guard handles a group arriving together.'],
      ['Equipment and handover', 'Compare pedestrian gates and vehicle barriers against the site drawing, weather exposure and traffic levels. Confirm pedestrian detection, accessibility and emergency arrangements with the installer and site safety team. Record who handles hardware faults and how staff direct arrivals while a lane is unavailable.'],
    ],
    tests: [['Two shifts overlap at the entrance', 'The queue stays inside the agreed area and the accessible lane stays clear.'], ['A delivery arrives while staff are entering', 'Vehicle verification takes place clear of the pedestrian lane.'], ['A lane is taken out of service during a supervised trial', 'Staff can direct users to the agreed alternate route.']],
    references: [['Mantra smart spaces and entrance controls', 'https://www.mantratec.com/Business/Smart-Space'], ['Spectra access control system', 'https://www.spectra-vision.com/access-control-system/']],
  },
  visitor: {
    title: 'From booking to checkout and the visit register',
    stages: ['Book an appointment or record a walk-in', 'Verify identity and confirm the host', 'Capture the required details and issue a badge', 'Notify the host and confirm arrival', 'Check who is still on site', 'Check out and reconcile open visits'],
    systems: ['Reception or optional kiosk', 'EasyVisit and SQL Server', 'Host notifications and optional access control', 'Active visit list and exports'],
    topics: [
      ['Appointments, walk-ins and optional kiosks', 'EasyVisit supports scheduled visits and walk-ins. Use a prebooked guest, an unscheduled contractor and a returning vendor to check which details reception must collect. Verify where a photo badge is printed and, if a kiosk is in scope, which cases still need a receptionist.'],
      ['Host notifications and visitor access', 'Test the configured notification channel and who takes over when a host cannot respond. If temporary door access is in scope, ask how the visit approval becomes a credential, which doors it covers and when access ends. Check the exact integration and licensing in the quote.'],
      ['On-site list, checkout and exports', 'At shift change, reception needs a list of visitors still on site. Pick a visit on that list and follow it through checkout, badge return and the final CSV, Excel or PDF export. Ask who can amend a missing checkout and which fields can be kept or removed under your retention policy.'],
    ],
    tests: [['A walk-in arrives and the host is unavailable', 'Reception can see the pending visit and follow its escalation process.'], ['A visitor returns a badge', 'The visit closes, and any linked temporary access ends as agreed.'], ['Reception exports visits for one site and one day', 'The file matches the visit register and contains the agreed fields.']],
    references: [['Spectra visitor management system', 'https://www.spectra-vision.com/visitor-management-system/'], ['Mantra visitor management system', 'https://www.mantratec.com/Solutions/Visitor-Management-System']],
  },
  interlock: {
    title: 'Plan the sequence, the panel and the site checks',
    stages: ['Group doors by room and route', 'Define each allowed opening sequence', 'Confirm the door state at the panel', 'Permit the next door when conditions are met', 'Show held-door conditions to staff', 'Sign off emergency and recovery behaviour'],
    systems: ['Door positions and controls', 'Indian Infotech interlock panel', 'Locks and local indicators', 'Optional monitoring interfaces'],
    topics: [
      ['Panel capacity and the door schedule', 'Indian Infotech lists interlock panels for 2, 3, 4, 6 and 8 doors. Count the doors that belong to each sequence and record the door contact, lock and mounting requirements. Use the schedule to check the exact panel model, power provision and any optional connections before ordering.'],
      ['Cleanroom use and responsibility', 'In an airlock, coordinated door opening helps limit air exchange between spaces. The HVAC and facilities teams own pressure control and validation. Review the interlock and ventilation requirements together, including where operators need a clear indication that the next door is ready.'],
      ['Interfaces and commissioning', 'Confirm which access control, monitoring and emergency interfaces belong in the project. Have the site safety and installation teams approve emergency behaviour and recovery before commissioning. Ask for a test record for each door group, including normal sequences, a held-open door and restoration after an authorised test.'],
    ],
    tests: [['Staff follow the normal airlock sequence', 'Indicators and door availability follow the approved sequence.'], ['A door remains open during a supervised test', 'The next door and indicators respond according to the signed-off design.'], ['The site safety team runs the emergency test', 'Behaviour and recovery match the approved cause-and-effect schedule.']],
    references: [['Spectra door interlocking system', 'https://www.spectra-vision.com/door-interlocking-system/']],
  },
  canteen: {
    title: 'Trace a meal from eligibility to settlement',
    stages: ['Configure locations, items and meal periods', 'Assign employee eligibility and subsidy rules', 'Identify the employee at the counter', 'Record the item and charge', 'Review cancellations and duplicate attempts', 'Reconcile meals and subsidy totals', 'Prepare payroll or vendor settlement'],
    systems: ['Employee and location setup', 'Meal counter and transactions', 'Easy Canteen reports', 'Payroll or caterer reconciliation'],
    topics: [
      ['Location setup and menu rules', 'Use a plant and an office in the demo, each with its own counter and meal period. Ask who maintains the menu and prices and how policy differs for employees, contractors or night-shift staff. Check whether the next day’s setup carries over and who can correct a meal posted to the wrong location.'],
      ['Subsidy, payment and exceptions', 'For a ₹80 meal with a ₹50 subsidy, ask the operator to show the ₹30 employee share on the transaction and the resulting report. Run the same test with a second meal attempt and a cancelled meal. Confirm which prepaid, postpaid or payroll deduction options are included in the proposed setup.'],
      ['Reports, payroll and caterer settlement', 'The site team needs counts by counter, meal period and item. Payroll needs the authorised employee deductions, and finance needs to reconcile employee shares, subsidies and vendor charges. Use the same date range and transaction sample across all reports. Confirm the fields, export format and handling of reversed transactions.'],
    ],
    tests: [['An eligible employee takes a subsidised meal', 'The item price, employer subsidy and employee share reconcile.'], ['A transaction is cancelled after posting', 'The history shows the cancellation and the net report adjusts.'], ['Finance closes a day across two sites', 'Site totals and the combined summary reconcile against the transaction sample.']],
    references: [['Spectra canteen management system', 'https://www.spectra-vision.com/canteen-management-system/'], ['Mantra canteen management system', 'https://www.mantratec.com/Solutions/Canteen-Management-System']],
  },
  consultation: {
    title: 'Turn the requirements into a rollout plan',
    stages: ['List the sites and current problems', 'Collect volumes, layouts and sample files', 'Agree the first rollout scope', 'Validate the hardware and data handoffs', 'Run a representative pilot', 'Sign off and schedule the rollout'],
    systems: ['Operations and site brief', 'IT and system owners', 'Pilot site and scenarios', 'Procurement and service handover'],
    topics: [
      ['What the team should bring', 'Bring a site plan, the current process, peak headcounts, sample reports and a list of devices already installed. Describe two or three decisions the project should improve. For example, track who reviews a missed punch or how long the security team takes to confirm a contractor’s arrival.'],
      ['Scope and quote comparison', 'Ask for hardware, software, installation, integration, training and ongoing support as separate quote items. Have each vendor identify dependencies and exclusions. If the proposed system exchanges files with HR or payroll, agree who owns field mapping, error handling and future changes when either system is updated.'],
      ['Pilot and acceptance', 'Choose a pilot that represents your normal traffic and at least one exception. Give each test an owner, a measurable pass condition and the evidence to save. Capture the support contacts and escalation process during pilot handover so the site team knows who owns each issue after launch.'],
    ],
    tests: [['A pilot site runs its busiest normal period', 'The agreed throughput and handoff targets are met.'], ['A planned data exchange uses representative files', 'The receiving team checks totals, IDs and the error report.'], ['The vendor hands over the pilot', 'The project owner receives the scope, acceptance results and support contacts.']],
    references: [['Indian Infotech procurement resources', '/resources/procurement'], ['Mantra smart spaces', 'https://www.mantratec.com/Business/Smart-Space']],
  },
} satisfies Record<string, {
  title: string;
  stages: string[];
  systems: string[];
  topics: [string, string][];
  tests: [string, string][];
  references: [string, string][];
}>;

export type SolutionGuideId = keyof typeof guideDetails;
