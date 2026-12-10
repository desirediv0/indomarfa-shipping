export const company = {
  name: 'INDOMARFA SHIPPING INDIA PRIVATE LIMITED',
  shortName: 'INDOMARFA',
  tagline: 'Progress with Quality',
  phoneDisplay: '+91 95408 45559',
  phoneHref: 'tel:+919540845559',
  whatsappHref:
    'https://wa.me/919540845559?text=' +
    encodeURIComponent('Hello INDOMARFA team, I would like to enquire about ship agency services.'),
  addressLines: [
    'E-518, First Floor, Near Ramphal Chowk,',
    'Sector-7, Dwarka,',
    'New Delhi – 110077, India',
  ],
  addressOneLine:
    'E-518, First Floor, Near Ramphal Chowk, Sector-7, Dwarka, New Delhi – 110077, India',
  mapsQuery: 'E-518, Near Ramphal Chowk, Sector 7, Dwarka, New Delhi 110077',
  // Set NEXT_PUBLIC_SITE_URL once the production domain is known.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapsQuery)}`
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(company.mapsQuery)}&output=embed`

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Port Coverage', href: '/port-coverage' },
  { label: 'Contact Us', href: '/contact' },
]

export const services = [
  {
    id: 'husbandry',
    number: '01',
    title: 'Husbandry Agency Services',
    short:
      'Owner-side attendance for vessel, crew and principal needs before, during and after every call.',
    image: '/images/working-ship.jpg',
    alt: 'Offshore support vessel working at sea',
    intro:
      'Husbandry agency protects the owner’s and operator’s interests while the vessel is in port. We coordinate the practical requirements of the ship and its crew, keeping principals informed and costs under control.',
    items: [
      'Pre-arrival formalities and vessel call planning',
      'Coordination with port authorities and terminal operators',
      'Berth allocation and berthing arrangements',
      'Pilotage and tug assistance coordination',
      'Immigration and customs formalities',
      'Port clearance and sailing formalities',
      'Crew change arrangements',
      'Medical assistance and hospitalisation coordination for crew members',
      'Crew transportation and accommodation',
      'Delivery of ship’s stores, provisions and bonded supplies through authorised suppliers',
      'Fresh water arrangements',
      'Bunker supply coordination',
      'Launch boat and other husbandry arrangements',
      'Cash-to-master arrangements, subject to applicable banking and regulatory requirements',
      'Assistance with crew documentation and other vessel-related requirements',
    ],
  },
  {
    id: 'port-agency',
    number: '02',
    title: 'Port Agency Services',
    short:
      'Full port-call attendance — from appointment acceptance to outward clearance and final records.',
    image: '/images/harbor-aerial.jpg',
    alt: 'Aerial view of a container vessel alongside ship-to-shore cranes',
    intro:
      'As port agents we represent the vessel throughout its call, acting as the link between the principal, the port and every service provider involved in a safe and efficient turnaround.',
    items: [
      'Appointment acceptance and confirmation',
      'Pre-arrival notifications and documentation',
      'Submission of statutory vessel particulars',
      'Coordination with port control and marine departments',
      'Liaison with port authorities and terminal representatives',
      'Berthing and unberthing coordination',
      'Cargo operation monitoring',
      'Daily operational updates to principals',
      'Coordination with stevedores, surveyors and cargo superintendents',
      'Monitoring vessel turnaround time',
      'Departure formalities and outward clearance',
      'Preparation and submission of final port call documentation',
    ],
  },
  {
    id: 'cargo-agency',
    number: '03',
    title: 'Cargo Agency Services',
    short:
      'Cargo-side coordination across bulk, breakbulk, container, liquid and project cargo calls.',
    image: '/images/tanker-coast.jpg',
    alt: 'Product tanker at anchor off the coast',
    intro:
      'We coordinate closely with shippers, receivers, charterers, terminals, stevedores and surveyors so that cargo operations proceed smoothly, are properly recorded and are reported to principals on time.',
    items: [
      'Dry bulk cargo vessels',
      'Breakbulk and general cargo vessels',
      'Container vessels',
      'Liquid bulk carriers',
      'Tankers',
      'Project cargo vessels',
      'Offshore and support vessels, where applicable',
    ],
    stakeholders: ['Shippers', 'Receivers', 'Charterers', 'Terminals', 'Stevedores', 'Surveyors'],
  },
  {
    id: 'documentation',
    note: 'All activities are undertaken in accordance with applicable Indian laws, port regulations and the requirements of the relevant authorities.',
    number: '04',
    title: 'Documentation & Regulatory Compliance',
    short: 'Accurate, timely port-call records and statutory formalities handled with care.',
    image: '/images/container-ops.jpg',
    alt: 'Spreader lifting a container into a vessel hold',
    intro:
      'Every port call produces a trail of statutory and commercial documents. We prepare, verify and submit them carefully, so principals receive complete and accurate records for each call.',
    items: [
      'Vessel arrival and departure documentation',
      'Port entry and clearance formalities',
      'Customs-related documentation and coordination',
      'Immigration formalities',
      'Crew and passenger documentation',
      'Cargo manifests and associated documentation',
      'Statements of Facts',
      'Notice of Readiness (NOR) coordination and documentation',
      'Time sheets and port call records',
      'Port disbursement accounts',
      'Statutory declarations and other applicable documentation',
    ],
  },
]

// lat / lon are approximate and used only for the stylised coastline map.
export const westPorts = [
  {
    name: 'Deendayal Port',
    place: 'Kandla, Gujarat',
    lat: 23.03,
    lon: 70.22,
    image: '/images/tanker-aerial.jpg',
  },
  {
    name: 'Mumbai Port',
    place: 'Mumbai, Maharashtra',
    lat: 18.95,
    lon: 72.84,
    image: '/images/port-night.jpg',
  },
  {
    name: 'Jawaharlal Nehru Port',
    place: 'Navi Mumbai, Maharashtra',
    lat: 18.95,
    lon: 72.95,
    image: '/images/strait-aerial.jpg',
  },
  { name: 'Mormugao Port', place: 'Goa', lat: 15.41, lon: 73.8, image: '/images/working-ship.jpg' },
  {
    name: 'New Mangalore Port',
    place: 'Mangaluru, Karnataka',
    lat: 12.92,
    lon: 74.8,
    image: '/images/seaport-cloudy.jpg',
  },
  {
    name: 'Cochin Port',
    place: 'Kochi, Kerala',
    lat: 9.97,
    lon: 76.25,
    image: '/images/container-ship.jpg',
  },
]

export const eastPorts = [
  {
    name: 'Chennai Port',
    place: 'Chennai, Tamil Nadu',
    lat: 13.09,
    lon: 80.3,
    image: '/images/crane-containers.jpg',
  },
  {
    name: 'Kamarajar Port',
    place: 'Ennore, Tamil Nadu',
    lat: 13.26,
    lon: 80.34,
    image: '/images/port-cranes-aerial.jpg',
  },
  {
    name: 'V.O. Chidambaranar Port',
    place: 'Thoothukudi, Tamil Nadu',
    lat: 8.76,
    lon: 78.2,
    image: '/images/harbor-sunset.jpg',
  },
  {
    name: 'Visakhapatnam Port',
    place: 'Visakhapatnam, Andhra Pradesh',
    lat: 17.69,
    lon: 83.29,
    image: '/images/freight-harbor.jpg',
  },
  {
    name: 'Paradip Port',
    place: 'Paradip, Odisha',
    lat: 20.26,
    lon: 86.67,
    image: '/images/ship-high-angle.jpg',
  },
  {
    name: 'Syama Prasad Mookerjee Port',
    place: 'Kolkata, West Bengal',
    lat: 22.55,
    lon: 88.3,
    image: '/images/cranes-skyline.jpg',
  },
]

export const coverageNote =
  'Port coverage is presented as our intended operational network and is subject to applicable port-specific licences, registrations, permissions and local operational arrangements. It does not represent a confirmed direct presence at every port.'
