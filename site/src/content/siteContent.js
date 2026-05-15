export const DONATE_URL = 'https://donate.bircom.in/donate.html'
export const BIRCOM_IN_URL = 'https://bircom.in/'
export const BIRCOM_IN_DISCLAIMER_URL = 'https://bircom.in/#disclaimer'
export const SUPPORT_EMAIL = 'support@mail.bircom.in'
export const CIN = 'U88900UP2025NPL229680'

export const pages = [
  {
    id: 'home',
    label: 'Home',
    eyebrow: 'Bircom SAR',
    title: 'Rapid response for people in distress — anywhere, anytime.',
    summary:
      'Technology-enabled search and rescue, community emergency hubs, and medical evacuation across India — planned direction while we prepare to commence operations.',
  },
  {
    id: 'mission',
    label: 'Mission',
    eyebrow: 'Our aim',
    title: 'Our mission',
    summary:
      'To locate, stabilise, and transport people in distress from hard-to-access areas to appropriate care — with dignity and privacy.',
  },
  {
    id: 'services',
    label: 'Services',
    eyebrow: 'Future intentions',
    title: 'What we plan to do',
    summary:
      'These services are not operational yet. They describe what we intend to build once setup is complete.',
  },
  {
    id: 'how',
    label: 'How It Works',
    eyebrow: 'Planned process',
    title: 'How we intend it to work',
    summary:
      'A four-step model for when coordination and assets are in place — not available today.',
  },
  {
    id: 'involve',
    label: 'Get Involved',
    eyebrow: 'Community',
    title: 'Get involved',
    summary:
      'Volunteer, train, or partner with us as we organise — contact us to express interest.',
  },
  {
    id: 'disclaimer',
    label: 'Disclaimer',
    eyebrow: 'Legal',
    title: 'Disclaimer and limitations',
    summary:
      'We are not an emergency service. Operational SAR has not commenced. Please read before using this site.',
  },
  {
    id: 'contact',
    label: 'Contact',
    eyebrow: 'Reach us',
    title: 'Contact',
    summary:
      'Head office in Noida. Email or call for general enquiries — not for emergency response.',
  },
]

export const trustHighlights = [
  'Air and ground evacuation (planned)',
  'Community hubs and training (planned)',
  'Personal beacons and secure app (planned)',
]

export const statusCard = {
  title: 'We are working on a 24/7 emergency line',
  body: 'We received our non-profit licence and related permissions on 8 August 2025 and are getting organised as soon as possible.',
  muted: 'We are working on immediate coordination for rescue and medical evacuation.',
  pills: [
    'Helicopter evac (planned)',
    'Ambulance (planned)',
    'Remote tracking (planned)',
  ],
}

export const missionText =
  'To locate, stabilise and transport people in distress from hard-to-access areas to appropriate care facilities, using a blend of community networks, trained responders, and technology — while preserving privacy and dignity.'

export const services = [
  {
    title: 'Search and rescue operations',
    text: 'Deploy trained teams with aerial and ground assets to reach and extract people from challenging environments.',
  },
  {
    title: 'Community emergency hubs',
    text: 'Local hubs offering first-response equipment, volunteers, and secure access to the Foundation’s platform.',
  },
  {
    title: 'Personal beacons and app',
    text: 'Privacy-first personal beacons and mobile app for instant alerts, location sharing, and medical info access.',
  },
  {
    title: 'Training and capacity building',
    text: 'Courses for volunteers and professionals: triage, rope rescue, air evacuation basics, and incident command.',
  },
]

export const howSteps = [
  {
    title: 'Alert',
    text: 'Activate the app or beacon to send an encrypted SOS to our coordination center.',
  },
  {
    title: 'Locate',
    text: 'Real-time tracking and nearest hub or asset identification.',
  },
  {
    title: 'Respond',
    text: 'Dispatch the right asset: volunteer team, ambulance, or helicopter.',
  },
  {
    title: 'Transfer',
    text: 'Transport to the chosen medical facility and assist with claims and follow-up.',
  },
]

export const involveCards = [
  {
    title: 'Volunteer or train',
    text: 'Join our volunteer network or enrol in certified training programs to assist in operations and community preparedness.',
    cta: 'Contact us',
    href: '#contact',
  },
  {
    title: 'Corporate partnerships and CSR',
    text: 'Partner with us for CSR programs, equipment donations, or to sponsor community hubs.',
    cta: 'Partner with us',
    href: '#contact',
  },
]

export const bankSummary = {
  accountName: 'Bircom Search and Rescue Foundation',
  accountNumber: '50200111781921',
  ifsc: 'HDFC0001292',
  bank: 'HDFC Bank Ltd.',
  branch: 'Shop No 8, B 127, Sector 41, Noida - 201303',
}

export const contact = {
  officeLines: ['D 313, Ram Vihar, Sector 30', 'Noida 201303, Uttar Pradesh, India'],
  phone: '+91 9805058737',
}

export const disclaimerSections = [
  {
    title: 'Pre-operational status',
    warning: true,
    paragraphs: [
      `Bircom Search and Rescue Foundation is a Section 8 non-profit company registered in India (CIN ${CIN}). We received our non-profit licence and related permissions on 8 August 2025 and are still organising. Our search-and-rescue, evacuation, coordination, and related operational services have not commenced. This website describes our aims and preparation only.`,
    ],
  },
  {
    title: 'Not an emergency or rescue service',
    paragraphs: [
      'Bircom Search and Rescue Foundation, Bircom, and bircom.in are not an emergency response service, rescue agency, air-traffic authority, aviation regulator, medical service, or guarantee of rescue. In an emergency, contact official emergency services, local authorities, and your established rescue contacts immediately. Do not wait for or depend on the Foundation, this website, or any community network.',
    ],
  },
  {
    title: 'Intended services are not yet offered',
    paragraphs: [
      'Any mention of 24/7 lines, helicopter evacuation, ambulances, remote tracking, coordination centres, apps, beacons, community hubs, training programmes, or volunteer deployment describes future intentions, not current offers.',
    ],
  },
  {
    title: 'Use at your own risk',
    list: [
      'Search and rescue, evacuation, paragliding, mountain travel, remote-area activity, and related situations involve inherent risks, including serious injury or death.',
      'You remain fully responsible for your training, equipment, weather decisions, route and flight planning, insurance, emergency planning, and compliance with local rules.',
      'Do not rely on this site, any future Foundation service, tracker data, Meshtastic, LoRa devices, or any community network as your only safety system.',
      'Use of any information, device, software, tracker, map, antenna, relay, or network mentioned here or linked from here is entirely at your own risk.',
    ],
  },
  {
    title: 'No warranty or guarantee',
    list: [
      'Information on this site is for general awareness and organisational transparency only. It is not professional, technical, aviation, medical, legal, or rescue advice.',
      'All information is provided on an as-is and as-available basis.',
      'No guarantee is made about accuracy, completeness, timeliness, location accuracy, message delivery, network coverage, device performance, battery life, firmware behaviour, map data, or rescue outcomes.',
      'Radio links, GPS, batteries, phones, internet services, trackers, maps, software, weather, terrain, and human response can all fail or be delayed.',
    ],
  },
  {
    title: 'Third-party tools and links',
    paragraphs: [
      'Meshtastic, Meshtastic.org, device manufacturers, firmware, apps, maps, trackers, hosting services, banks, and external websites are independent third-party systems. Bircom Search and Rescue Foundation does not control or warrant them and is not responsible for their content, availability, performance, security, updates, or errors.',
    ],
  },
  {
    title: 'No duty to monitor',
    paragraphs: [
      'Nothing on this site creates a duty or obligation for Bircom Search and Rescue Foundation, bircom.in, or any community participant to monitor flights, messages, locations, tracker data, devices, relays, emergencies, distress calls, or rescue operations.',
    ],
  },
  {
    title: 'Limitation of liability',
    warning: true,
    paragraphs: [
      'To the fullest extent permitted by applicable law, Bircom Search and Rescue Foundation, bircom.in, Bircom, its directors, members, volunteers, contributors, donors, supporters, and community participants shall not be liable for any injury, death, loss, damage, claim, delay, failed communication, failed or delayed rescue, inaccurate location, data error, device failure, network failure, reliance on information, or use or inability to use any tool, link, device, software, tracker, or community network mentioned on or linked from this site.',
      'Nothing in this disclaimer is intended to exclude liability where such exclusion is not permitted by law.',
    ],
  },
]
