export type Sector = {
  name: string;
  headline: string;
  summary: string;
  alt: string;
  focus: string;
  workflows: [string, string][];
  hardware: [string, string];
  software: [string, string, string];
  pilot: string;
  faq: [string, string];
  reference: [string, string];
};

const easytime = '/software/easytime-online';
const visitors = '/solutions/visitor-management';

export const sectors: Record<string, Sector> = {
  pharma: {
    name: 'Pharma',
    headline: 'Manage access from the staff gate to the cleanroom.',
    summary: 'Plan staff attendance, controlled doors and escorted visits for pharmaceutical plants and research facilities.',
    alt: 'Personnel in cleanroom garments beside enclosed pharmaceutical equipment',
    focus: 'Where does general staff entry end and controlled access begin?',
    workflows: [
      ['Staff entrance', 'Record attendance before gowning. Try credentials with the people and protective equipment used on each shift.'],
      ['Gowning and airlocks', 'Have QA and facilities define approved roles and door sequences. Include permitted exits and emergency release in the acceptance tests.'],
      ['Labs and vendor visits', 'Assign room permissions through the area owner. Keep service engineers on host-approved routes with an agreed escort procedure.'],
    ],
    hardware: ['door-interlock-system', 'Evaluate coordinated doors where the facility design calls for an interlock. Test door contacts, emergency release and power recovery with facilities and QA.'],
    software: ['Easytime Online', easytime, 'Manage shift records, missing punches and attendance approvals at the designated workforce checkpoint.'],
    pilot: 'Bring one controlled-door pair, one staff checkpoint and your current QA approval process. Agree on the door tests and the attendance reports before selecting equipment.',
    faq: ['Does a door interlock qualify a cleanroom?', 'Cleanroom qualification is a facility-level activity. Your QA and engineering teams own qualification, training, gowning, airflow and contamination controls. An interlock coordinates door operation within that design.'],
    reference: ['European Commission · EudraLex Volume 4, Annex 1', 'https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en'],
  },
  chemical: {
    name: 'Chemical',
    headline: 'Know who enters, and where they’re cleared to go.',
    summary: 'Plan contractor arrivals, shift attendance and zone access for chemical plants and process facilities.',
    alt: 'An engineer on a walkway among vessels and pipework at a chemical processing facility',
    focus: 'How does a contractor get from the gate to the work area?',
    workflows: [
      ['Main gate', 'Check the contractor roster and the responsible host before issuing access. Give security a clear path for unexpected arrivals.'],
      ['Process-area boundary', 'Have the area owner confirm induction and work authorization before granting permission. Review equipment suitability against the site’s area classification.'],
      ['Shift handover', 'Review missed punches, workers still on site and permissions due to expire. Assign each exception to security, the area owner or HR.'],
    ],
    hardware: ['ai-60', 'Evaluate face, fingerprint or card identification at an approved general-access checkpoint. Confirm PPE, placement and environmental suitability.'],
    software: ['Visitor Management', visitors, 'Capture the purpose, host and checkout of contractor visits. Review open visits with the gate team.'],
    pilot: 'Start with one contractor crew and one gate. Walk through a late arrival, a change of work area and end-of-day credential recovery with security and EHS.',
    faq: ['Can a gate log serve as the emergency muster list?', 'Use the site’s approved emergency accountability procedure. Compare gate records against physical drills and account for missed exits, visitors and workers who move between areas.'],
    reference: ['OSHA · Process safety management guidance for contractors', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119AppC'],
  },
  textile: {
    name: 'Textiles',
    headline: 'Keep shifts and overtime in order across textile units.',
    summary: 'Organize shift check-in, overtime review and attendance across weaving, processing and garment units.',
    alt: 'A textile mill technician walking beside rows of weaving looms',
    focus: 'What happens when two shifts reach the same entrance?',
    workflows: [
      ['Factory entrance', 'Observe a real shift change. Measure queue time and retries before deciding where to place readers or add lanes.'],
      ['Production units', 'Map each employee to the right unit and roster. Check how the time office handles transfers, temporary crews and shifts that cross midnight.'],
      ['Overtime and payroll', 'Send missing punches and overtime to supervisors for review before the pay run. Keep an approved record of corrections.'],
    ],
    hardware: ['ai-60', 'Compare face, fingerprint and card identification during actual shift traffic. Confirm reader placement and environmental suitability where lint or dust is present.'],
    software: ['Easytime Online', easytime, 'Organize shift, leave and attendance exceptions across units. Review the approved output with the payroll team.'],
    pilot: 'Test one entrance and two overlapping shifts. Compare queue time, missed punches and the time it takes supervisors to close exceptions.',
    faq: ['How should we handle a punch after midnight?', 'Agree which work date the punch belongs to under your roster rules. Test the overnight shift, a missed checkout and an approved overtime extension before rollout.'],
    reference: ['ILO and IFC Better Work · Working hours and wages in the garment sector', 'https://www.betterwork.org/reports-and-publications/71188/'],
  },
  manufacturing: {
    name: 'Manufacturing',
    headline: 'Get people on shift and through the right entrances.',
    summary: 'Connect gate operations, workforce attendance and access permissions for busy manufacturing sites.',
    alt: 'Two manufacturing workers walking alongside an industrial assembly line',
    focus: 'Who takes ownership when a shift starts with an exception?',
    workflows: [
      ['Pedestrian entrance', 'Observe the busiest shift change and map the staff route separately from vehicle movements. Check accessibility and emergency egress before selecting a lane.'],
      ['Shop floor', 'Assign zone access through a named owner. Define how temporary workers and maintenance contractors receive and return credentials.'],
      ['Time office', 'Give supervisors a way to review missed punches and shift swaps before attendance goes to payroll. Keep operational handover with the production team.'],
    ],
    hardware: ['ts200-series', 'Evaluate a tripod turnstile for a staffed pedestrian entry. Confirm peak throughput, accessible passage and emergency behavior with the site team.'],
    software: ['Easytime Online', easytime, 'Organize shift rosters and attendance corrections across departments before the time office closes the period.'],
    pilot: 'Pick the busiest gate and one department with rotating shifts. Time the queue, test a missed punch and agree how security hands exceptions to the time office.',
    faq: ['Should we use one reader for gate access and attendance?', 'Start by deciding what each event means. Test whether multiple gate passages, breaks or contractor entries would produce incorrect attendance before linking the workflows.'],
    reference: ['UK Health and Safety Executive · Shift handover', 'https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm'],
  },
  'service-provider': {
    name: 'Service Providers',
    headline: 'Manage attendance for teams working across client sites.',
    summary: 'Review attendance by location, give supervisors a clear way to resolve exceptions and coordinate hosted visits.',
    alt: 'A facilities supervisor speaking with a field technician in a commercial building lobby',
    focus: 'Who confirms a shift when staff work at someone else’s site?',
    workflows: [
      ['Roster and assignment', 'Assign each team to the client site and shift they are expected to cover. Give supervisors a process for short-notice substitutions.'],
      ['Client-site arrival', 'Agree which check-in method each client permits and who can correct a failed check-in. Decide how to handle locations with limited connectivity.'],
      ['Supervisor review', 'Review missing records against the agreed site roster. Define which attendance reports clients can see and who approves changes before payroll.'],
    ],
    hardware: ['mini-ai-30', 'Evaluate a compact face-recognition terminal where a staffed client location permits fixed check-in. Confirm client permissions and connectivity first.'],
    software: ['Easytime Online', easytime, 'Review attendance, shifts and corrections by location. Confirm the supported check-in method for each site during the demo.'],
    pilot: 'Choose two client sites with different check-in conditions. Test a scheduled shift, a substitute worker and a site without reliable connectivity.',
    faq: ['Can each client site have a different check-in process?', 'Map each site’s permitted methods first, then confirm supported options, supervisor approvals and reporting in the proposed deployment.'],
    reference: ['OSHA · Coordination between host employers and staffing agencies', 'https://www.osha.gov/safety-management/communication'],
  },
  engineering: {
    name: 'Engineering',
    headline: 'Give workshops, labs and project areas clear access rules.',
    summary: 'Manage employee attendance, vendor visits and access to tool rooms, test bays and prototype areas.',
    alt: 'A technician inspecting a machined component beside an enclosed CNC machine',
    focus: 'Who owns access when a team or project changes?',
    workflows: [
      ['Tool room and lab', 'Assign a room owner who approves access and removes it when someone changes role. Review the credential method against gloves and other workwear.'],
      ['Project and test bays', 'Set access around the people assigned to the work and the periods they need it. Review temporary permissions as projects close.'],
      ['Supplier and service visits', 'Register the visit against a host. Agree which rooms need an escort and make checkout part of the reception handoff.'],
    ],
    hardware: ['i-18', 'Evaluate fingerprint access for selected staff-only doors. Review glove use, door construction, release hardware and emergency exit arrangements.'],
    software: ['Visitor Management', visitors, 'Coordinate supplier demos, calibration visits and equipment servicing with a named host and a recorded checkout.'],
    pilot: 'Start with a tool room and a vendor visit. Test an authorized entry, a denied credential, a project transfer and the checkout handoff.',
    faq: ['Can workshop access authorization cover machine operation?', 'Assign workshop entry and permission to operate equipment through their respective site procedures. Keep operator qualification, machine guarding and maintenance isolation under the responsible safety team.'],
    reference: ['OSHA · Control of hazardous energy during servicing', 'https://www.osha.gov/enforcement/directives/std-01-05-019'],
  },
  food: {
    name: 'Food Processing',
    headline: 'Fit attendance around your hygiene routine.',
    summary: 'Plan shift attendance and controlled access around changing rooms, packing lines, sanitation and dispatch.',
    alt: 'Food packaging staff in hairnets beside a stainless production conveyor',
    focus: 'Where should a check-in happen before staff enter production?',
    workflows: [
      ['Staff entrance and changing', 'Observe staff arriving, changing and washing before a shift. Locate shared readers at a checkpoint approved by the food-safety team.'],
      ['Hygiene-controlled production', 'Define who may enter processing, packing and other controlled areas. Review reader cleanability and credential use with staff wearing normal protective equipment.'],
      ['Sanitation and dispatch', 'Give cleaners and service contractors an agreed access window and a named host. Keep driver check-in at dispatch where the site layout allows.'],
    ],
    hardware: ['ai-60', 'Evaluate face or card identification at the general staff entrance. Check PPE, moisture and cleaning exposure against the selected model and location.'],
    software: ['Easytime Online', easytime, 'Review rotating staff and sanitation shifts, leave and punch exceptions in the workforce attendance record.'],
    pilot: 'Walk one incoming shift and one sanitation crew through the site with production and food safety. Confirm check-in location, cleaning exposure and the process for handling exceptions.',
    faq: ['Where should attendance readers sit in a food plant?', 'Start with a location before the hygiene-controlled boundary. Ask food safety to approve placement based on staff movement, cleanability and PPE.'],
    reference: ['FSSAI · Hygiene requirements and Schedule 4', 'https://fssai.gov.in/inspection/hygiene-requirements'],
  },
};

export function sectorImage(slug: string) {
  return `/generated/industries/${slug}-editorial.webp`;
}
