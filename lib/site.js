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
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
]

export const services = [
  {
    id: 'husbandry',
    number: '01',
    title: 'Husbandry Agency Services',
    short:
      'Owner-side attendance for vessel, crew and principal needs before, during and after every call.',
    image: '/images/bulker-anchorage.jpg',
    alt: 'Geared bulk carrier at anchor with other vessels in the roads',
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
    image: '/images/bulk-loading-terminal.jpg',
    alt: 'Bulk carrier loading beneath a shiploader at a bulk terminal',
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
    image: '/images/tanker-bow-anchored.jpg',
    alt: 'Tanker at anchor, seen bow-on',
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
  {
    id: 'ship-broking',
    number: '05',
    title: 'Ship Broking',
    short:
      'Dry bulk shipbroking and cargo broking — connecting cargo requirements with suitable vessel availability.',
    image: '/images/bulker-open-sea.jpg',
    alt: 'Gearless bulk carrier at sea, seen from the air',
    intro:
      'INDOMARFA SHIPPING INDIA PRIVATE LIMITED is actively engaged in Dry Bulk Shipbroking and Cargo Broking services, acting as a strategic intermediary between shipowners, charterers, and cargo interests. We facilitate business opportunities by effectively connecting cargo requirements with suitable vessel availability, ensuring that both parties achieve commercially viable and mutually beneficial arrangements.',
    sections: [
      {
        title: 'Shipbroking',
        text: 'From a shipbroking perspective, we assist charterers in identifying and securing suitable vessels in accordance with their specific cargo requirements, trading routes, laycan schedules, vessel specifications, and freight expectations. Simultaneously, we support shipowners by sourcing suitable cargo employment opportunities for their vessels, with a focus on competitive freight levels, efficient vessel utilisation, and optimising trading performance.',
      },
      {
        title: 'Cargo broking',
        text: 'From a cargo broking perspective, we work closely with cargo owners, traders, and charterers to identify appropriate shipping solutions, coordinate vessel requirements, and negotiate competitive freight arrangements. Our approach focuses on understanding market dynamics, monitoring vessel positions and cargo movements, and facilitating timely negotiations to achieve successful fixture conclusions.',
      },
    ],
    stakeholdersLabel: 'We work with',
    stakeholders: ['Shipowners', 'Charterers', 'Cargo owners', 'Traders'],
  },
]

/*
 * Port network, grouped as INDOMARFA's operating regions.
 * lat / lon are the actual port (or anchorage) positions in decimal degrees; the coastline
 * map projects them directly, so keep them accurate when adding a port.
 * A port served at more than one spot (e.g. anchorages) lists `points: [[lat, lon], ...]`.
 */
export const portRegions = [
  {
    id: 'kutch',
    coast: 'west',
    name: 'Kutch',
    area: 'Gulf of Kutch, Gujarat',
    image: '/images/tanker-aerial.jpg',
    ports: [
      {
        name: 'Kandla',
        official: 'Deendayal Port',
        place: 'Kutch, Gujarat',
        lat: 23.02,
        lon: 70.22,
      },
      { name: 'Mundra', place: 'Kutch, Gujarat', lat: 22.74, lon: 69.7 },
    ],
  },
  {
    id: 'jamnagar',
    coast: 'west',
    name: 'Jamnagar',
    area: 'Saurashtra coast, Gujarat',
    image: '/images/tanker-top-dark.jpg',
    ports: [
      { name: 'Sikka', place: 'Jamnagar, Gujarat', lat: 22.44, lon: 69.83 },
      { name: 'Vadinar', place: 'Devbhumi Dwarka, Gujarat', lat: 22.47, lon: 69.7 },
      { name: 'Okha', place: 'Devbhumi Dwarka, Gujarat', lat: 22.47, lon: 69.07 },
      { name: 'Bedi', place: 'Jamnagar, Gujarat', lat: 22.52, lon: 70.03 },
      { name: 'Porbandar', place: 'Porbandar, Gujarat', lat: 21.63, lon: 69.6 },
      { name: 'Pipavav', place: 'Amreli, Gujarat', lat: 20.92, lon: 71.51 },
      { name: 'Bhavnagar', place: 'Bhavnagar, Gujarat', lat: 21.75, lon: 72.23 },
      { name: 'Salaya', place: 'Devbhumi Dwarka, Gujarat', lat: 22.32, lon: 69.6 },
      { name: 'Alang', place: 'Bhavnagar, Gujarat', lat: 21.4, lon: 72.19 },
    ],
  },
  {
    id: 'surat',
    coast: 'west',
    name: 'Surat',
    area: 'South Gujarat',
    image: '/images/product-tanker-aerial.jpg',
    ports: [
      { name: 'Dahej', place: 'Bharuch, Gujarat', lat: 21.69, lon: 72.54 },
      { name: 'Hazira', place: 'Surat, Gujarat', lat: 21.09, lon: 72.63 },
      { name: 'Magdalla', place: 'Surat, Gujarat', lat: 21.14, lon: 72.74 },
    ],
  },
  {
    id: 'maharashtra',
    coast: 'west',
    name: 'Maharashtra',
    area: 'Mumbai & Konkan coast',
    image: '/images/handysize-bulker.jpg',
    ports: [
      {
        name: 'Mumbai',
        official: 'Mumbai Port',
        place: 'Mumbai, Maharashtra',
        lat: 18.94,
        lon: 72.84,
      },
      {
        name: 'JNPT',
        official: 'Jawaharlal Nehru Port (Nhava Sheva)',
        place: 'Navi Mumbai, Maharashtra',
        lat: 18.95,
        lon: 72.95,
      },
      { name: 'Dharamtar', place: 'Raigad, Maharashtra', lat: 18.7, lon: 73.02 },
      { name: 'Jaigarh', place: 'Ratnagiri, Maharashtra', lat: 17.29, lon: 73.21 },
      { name: 'Angre', place: 'Ratnagiri, Maharashtra', lat: 17.27, lon: 73.23 },
      { name: 'Redi', place: 'Sindhudurg, Maharashtra', lat: 15.74, lon: 73.67 },
    ],
  },
  {
    id: 'goa',
    coast: 'west',
    name: 'Goa',
    area: 'Goa',
    image: '/images/bulker-stern.jpg',
    ports: [{ name: 'Mormugao', official: 'Mormugao Port', place: 'Goa', lat: 15.41, lon: 73.8 }],
  },
  {
    id: 'karnataka',
    coast: 'west',
    name: 'Karnataka',
    area: 'Karnataka coast',
    image: '/images/vlcc-stern.jpg',
    ports: [
      {
        name: 'New Mangalore',
        official: 'New Mangalore Port',
        place: 'Mangaluru, Karnataka',
        lat: 12.92,
        lon: 74.81,
      },
    ],
  },
  {
    id: 'kerala',
    coast: 'west',
    name: 'Kerala',
    area: 'Kerala coast',
    image: '/images/tanker-anchored.jpg',
    ports: [
      { name: 'Kochi', official: 'Cochin Port', place: 'Kochi, Kerala', lat: 9.96, lon: 76.26 },
    ],
  },
  {
    id: 'tamil-nadu',
    coast: 'east',
    name: 'Tamil Nadu',
    area: 'Coromandel coast',
    image: '/images/strait-aerial.jpg',
    ports: [
      {
        name: 'Chennai',
        official: 'Chennai Port',
        place: 'Chennai, Tamil Nadu',
        lat: 13.1,
        lon: 80.3,
      },
      {
        name: 'Ennore',
        official: 'Kamarajar Port',
        place: 'Ennore, Tamil Nadu',
        lat: 13.25,
        lon: 80.33,
      },
      {
        name: 'Tuticorin',
        official: 'V.O. Chidambaranar Port',
        place: 'Thoothukudi, Tamil Nadu',
        lat: 8.75,
        lon: 78.2,
      },
    ],
  },
  {
    id: 'andhra-pradesh',
    coast: 'east',
    name: 'Andhra Pradesh',
    area: 'Andhra coast',
    image: '/images/tanker-wake-aerial.jpg',
    ports: [
      {
        name: 'Vizag',
        official: 'Visakhapatnam Port',
        place: 'Visakhapatnam, Andhra Pradesh',
        lat: 17.69,
        lon: 83.28,
      },
      { name: 'Gangavaram', place: 'Visakhapatnam, Andhra Pradesh', lat: 17.62, lon: 83.23 },
      { name: 'Kakinada', place: 'Kakinada, Andhra Pradesh', lat: 16.98, lon: 82.28 },
    ],
  },
  {
    id: 'odisha',
    coast: 'east',
    name: 'Odisha',
    area: 'Odisha coast',
    image: '/images/bulker-deep-blue.jpg',
    ports: [
      {
        name: 'Paradip',
        official: 'Paradip Port',
        place: 'Jagatsinghpur, Odisha',
        lat: 20.26,
        lon: 86.67,
      },
      { name: 'Dhamra', place: 'Bhadrak, Odisha', lat: 20.8, lon: 86.96 },
      { name: 'Gopalpur', place: 'Ganjam, Odisha', lat: 19.28, lon: 84.93 },
    ],
  },
  {
    id: 'west-bengal',
    coast: 'east',
    name: 'West Bengal',
    area: 'Hooghly river & estuary',
    image: '/images/tanker-deck-rainbow.jpg',
    ports: [
      {
        name: 'Haldia',
        official: 'Haldia Dock Complex',
        place: 'Purba Medinipur, West Bengal',
        lat: 22.03,
        lon: 88.08,
      },
      {
        name: 'Kolkata',
        official: 'Syama Prasad Mookerjee Port',
        place: 'Kolkata, West Bengal',
        lat: 22.55,
        lon: 88.31,
      },
      {
        name: 'Sagar & Diamond Harbour',
        official: 'Hooghly anchorages',
        place: 'South 24 Parganas, West Bengal',
        points: [
          [21.65, 88.05],
          [22.19, 88.19],
        ],
      },
    ],
  },
]

export const westRegions = portRegions.filter((r) => r.coast === 'west')
export const eastRegions = portRegions.filter((r) => r.coast === 'east')

/** Every port, flattened, with its region and map points ([[lat, lon], ...]). */
export const ports = portRegions.flatMap((r) =>
  r.ports.map((p) => ({
    ...p,
    region: r.id,
    coast: r.coast,
    points: p.points || [[p.lat, p.lon]],
  })),
)
export const portCount = (coast) => ports.filter((p) => !coast || p.coast === coast).length

export const coverageNote =
  'Port coverage is presented as our intended operational network and is subject to applicable port-specific licences, registrations, permissions and local operational arrangements. It does not represent a confirmed direct presence at every port.'
