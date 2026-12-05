const name = 'The Ads Launcher';
const heroImage = '/campaign/solutions/heximedia/industrial-display-poster.webp';

type Feature = {
  id: 'devices' | 'schedules';
  label: string;
  title: string;
  description: string;
  details: readonly string[];
  visible: boolean;
};

const features: readonly Feature[] = [
  {
    id: 'devices',
    label: 'Devices and layouts',
    title: 'Organise displays by site. Set up each screen.',
    description: 'Associate devices with locations, companies and areas. Configure layouts per device and assign screens to those layouts before scheduling content.',
    details: ['Full screen', 'Split screen', 'Three grid', 'Four grid'],
    visible: true,
  },
  {
    id: 'schedules',
    label: 'Scheduling and playback',
    title: 'Choose what plays, where, and when.',
    description: 'Use Bulk Schedules to send a campaign to multiple devices. Check the Media Play Log to see which device played each item, when it started and how long it played.',
    details: ['PNG', 'JPG', 'MP4', 'PDF', 'URL'],
    visible: true,
  },
];

export const heximedia = {
  name,
  slug: 'heximedia',
  path: '/solutions/heximedia',
  metadata: {
    title: `${name} | Digital Signage for Pharma & Manufacturing`,
    description: `Run ads, staff campaigns and site announcements on factory displays. Schedule campaigns across locations and review playback history with ${name}.`,
    image: heroImage,
  },
  hero: {
    title: 'Run campaigns on your factory displays.',
    description: 'Schedule ads and staff campaigns across pharmaceutical and manufacturing sites. Run a timed campaign or use Play Forever for messages you want to keep on screen.',
    visual: { src: heroImage, width: 1200, height: 800, alt: 'A large screen shows a medicine advertisement above a pharmaceutical production floor' },
    video: '/campaign/solutions/heximedia/industrial-display-loop.mp4',
    caption: 'Example campaigns on factory displays in pharmaceutical production and juice bottling.',
  },
  cta: {
    demo: { label: 'Book a Demo', href: `/contact?software=${encodeURIComponent(name)}#enquiry` },
    workflow: { label: 'Explore How It Works', href: '#how-it-works' },
    finalTitle: 'See how a campaign would run at your site.',
    finalDescription: 'Bring a sample ad or staff announcement and tell us where it needs to play. We’ll walk through scheduling, ongoing playback and checking the playback log.',
  },
  media: {
    title: 'From ad scheduling to playback review',
    steps: [
      { title: 'Organise devices', description: 'Group displays by location, company and area.' },
      { title: 'Configure screens', description: 'Choose a layout and assign the screens it uses.' },
      { title: 'Schedule ads', description: 'Choose the media, screens and duration. Set a campaign window or use Play Forever.' },
      { title: 'Review playback', description: 'Check device, media, start time, end time and duration.' },
    ],
    features,
  },
  playback: {
    title: 'Control when your campaigns play.',
    visual: { src: '/campaign/solutions/heximedia/packaging-floor-campaign.webp', width: 1536, height: 1024, alt: 'A Safety Week campaign plays on a wall-mounted display at a pharmaceutical packaging facility' },
    caption: 'Illustration of a Safety Week campaign beside a packaging line.',
    options: [
      { title: 'Timed campaigns', description: 'Give a Safety Week or employee wellness campaign a start and end time. Set the screen time for each ad or announcement.' },
      { title: 'Ongoing playback', description: 'Use Play Forever for messages you want to keep showing, such as an employee benefits promotion or a standing site announcement.' },
    ],
  },
  governance: {
    title: 'Set access rules and review activity',
    items: [
      { title: 'Roles and data policies', description: 'Configure module-level actions by role and scope data access by location, company, area or department. Assign roles and policies to users.' },
      { title: 'Playback and authentication history', description: 'Filter playback history by device, media and date. Review device authentication history and consult the audit trail for administrative changes.' },
    ],
  },
  connections: {
    title: 'What you can connect and configure',
    items: [
      { title: 'Display devices', description: 'Register devices, associate them with sites and configure their layouts and screens.' },
      { title: 'Media files', description: 'Select PNG, JPG, MP4 or PDF files when preparing a schedule.' },
      { title: 'URL content', description: 'Choose URL as the media type and supply the content address. Confirm rendering on your intended display during the demo.' },
      { title: 'Status-data endpoints', description: 'Associate an endpoint URL with a device and form template. Configure the refresh interval, filters, ordering and colour rules.' },
    ],
  },
  faqs: [
    { question: 'Can I schedule the same media across multiple devices?', answer: 'Yes. Bulk Schedules supports multiple device targets. Use a single-device schedule when you want to work with one device and its assigned screens.' },
    { question: 'Can I set up ads for ongoing playback?', answer: `${name} offers a Play Forever option for ongoing media. For a promotion with a fixed window, use the start and end time settings.` },
    { question: 'Which file types and screen layouts can I choose?', answer: 'Schedules offer PNG, JPG, MP4, PDF and URL. Device layouts include full screen, split screen, three grid and four grid. Bring sample media to the demo to check it against your intended setup.' },
    { question: 'How do production and cleaning records work together?', answer: 'Use separate forms for planned and actual production status, cleaning due and cleaned details. Device, date and optional shift give teams a common reference when reviewing the records.' },
    { question: 'Can access be scoped by site or responsibility?', answer: 'Role settings configure actions by module. Data policies provide scope settings for locations, companies, areas and departments.' },
    { question: `Can ${name} use status data from another system?`, answer: 'The endpoint configuration accepts a URL, a form template and refresh rules for a device. Bring your data source to the demo so the team can confirm the connection requirements.' },
    { question: 'What should I bring to a demo?', answer: 'Bring a list of locations and screens, examples of the media or URLs you want to schedule, and a sample production or cleaning workflow you want to review.' },
  ],
};
