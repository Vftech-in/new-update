import {
  Server,
  Network,
  Cloud,
  ShieldCheck,
  Cctv,
  Users,
  Headphones,
  ShoppingCart,
  Lightbulb,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const company = {
  name: 'VeriForm Technologies',
  shortName: 'VeriForm',
  tagline: 'Solutions That Empower. Technology That Delivers.',
  subline:
    'Delivering Reliable Technology, Procurement & Digital Transformation Solutions',
  description:
    'VeriForm Technologies is a trusted provider of IT infrastructure, enterprise procurement, cloud solutions, cybersecurity, managed services, and digital transformation consulting. We help organizations build secure, scalable, and future-ready technology environments that drive business growth and operational excellence.',
  phone: '+91 80954 58550',
  email: 'info@vftech.in',
  website: 'www.vftech.in',
  address: 'Bengaluru, Karnataka, India',
  hours: {
    weekdays: 'Monday – Saturday: 9:00 AM – 6:30 PM',
    sunday: 'Sunday: Closed',
  },
  social: {
    linkedin: 'https://www.linkedin.com',
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    twitter: 'https://x.com/Vftech_in',
  },
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Partners', href: '/partners' },
  { label: 'Industries', href: '/industries' },
  { label: 'Contact', href: '/contact' },
]

export type Capability = {
  icon: LucideIcon
  title: string
  items: string[]
}

export const capabilities: Capability[] = [
  {
    icon: Server,
    title: 'IT Infrastructure',
    items: [
      'Servers & Workstations',
      'Storage Solutions',
      'Virtualization Platforms',
      'Data Center Solutions',
      'Backup & Disaster Recovery',
      'Infrastructure Modernization',
    ],
  },
  {
    icon: Network,
    title: 'Networking Solutions',
    items: [
      'LAN/WAN Infrastructure',
      'SD-WAN Solutions',
      'Wireless Infrastructure',
      'Structured Cabling',
      'Network Monitoring',
      'Network Security',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud Services',
    items: [
      'Microsoft Azure & 365',
      'AWS Solutions',
      'Google Cloud',
      'Cloud Migration',
      'Hybrid Cloud Deployments',
      'Cloud Backup Solutions',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    items: [
      'Endpoint Security',
      'Firewall Solutions',
      'Security Assessments',
      'Identity & Access Management',
      'Security Monitoring',
      'Risk Assessments',
    ],
  },
  {
    icon: Cctv,
    title: 'Surveillance & Access Control',
    items: [
      'CCTV Surveillance Systems',
      'Video Analytics Solutions',
      'Access Control Systems',
      'Biometric Attendance Systems',
      'Visitor Management Solutions',
    ],
  },
  {
    icon: Users,
    title: 'Collaboration Solutions',
    items: [
      'Microsoft Teams',
      'Zoom Solutions',
      'Cisco Webex',
      'Unified Communications',
      'Digital Workplace Platforms',
    ],
  },
]

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  items: string[]
}

export const services: Service[] = [
  {
    icon: ShoppingCart,
    title: 'Technology Procurement',
    description:
      'Authorized-channel sourcing of hardware and software with transparent, competitive pricing.',
    items: [
      'IT Hardware Procurement',
      'Software Licensing',
      'Enterprise Procurement Support',
      'Vendor Management',
      'OEM Solutions',
      'Procurement Consulting',
    ],
  },
  {
    icon: Lightbulb,
    title: 'IT Consulting',
    description:
      'Strategic guidance to align your technology roadmap with your business objectives.',
    items: [
      'Infrastructure Assessment',
      'Technology Roadmap Development',
      'Digital Transformation Strategy',
      'Security Consulting',
      'IT Governance & Optimization',
    ],
  },
  {
    icon: Wrench,
    title: 'Implementation Services',
    description:
      'End-to-end deployment of infrastructure, cloud, network and security solutions.',
    items: [
      'Infrastructure Deployment',
      'Cloud Migration',
      'Network Implementation',
      'Security Solution Deployment',
      'CCTV & Access Control Installation',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Scalable cloud adoption and migration across Microsoft, AWS and hybrid environments.',
    items: [
      'Microsoft Azure',
      'Microsoft 365',
      'Hybrid Cloud Solutions',
      'Cloud Backup & Recovery',
      'Email Migration Services',
    ],
  },
  {
    icon: Headphones,
    title: 'Managed Services',
    description:
      'Proactive monitoring and support that keeps your environment running around the clock.',
    items: [
      '24×7 Infrastructure Monitoring',
      'Helpdesk Support',
      'Preventive Maintenance',
      'AMC Services',
      'Security Operations Support',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity Services',
    description:
      'Comprehensive protection through audits, monitoring and awareness programs.',
    items: [
      'Endpoint Protection',
      'Security Audits',
      'Vulnerability Assessments',
      'Risk Management',
      'Security Awareness Training',
    ],
  },
]

export type PartnerGroup = {
  category: string
  brands: { name: string; slug: string }[]
}

export const partnerGroups: PartnerGroup[] = [
  {
    category: 'Hardware & Computing',
    brands: [
      { name: 'Dell Technologies', slug: 'dell' },
      { name: 'HP Inc.', slug: 'hp' },
      { name: 'Lenovo', slug: 'lenovo' },
      { name: 'ASUS', slug: 'asus' },
      { name: 'Acer', slug: 'acer' },
      { name: 'IBM', slug: 'ibm' },
      { name: 'HPE', slug: 'hpe' },
    ],
  },
  {
    category: 'Networking',
    brands: [
      { name: 'Cisco', slug: 'cisco' },
      { name: 'Aruba', slug: 'aruba' },
      { name: 'Juniper', slug: 'juniper' },
      { name: 'Ubiquiti', slug: 'ubiquiti' },
      { name: 'D-Link', slug: 'd-link' },
      { name: 'TP-Link', slug: 'tp-link' },
      { name: 'Netgear', slug: 'netgear' },
    ],
  },
  {
    category: 'Cloud & Productivity',
    brands: [
      { name: 'Microsoft', slug: 'microsoft' },
      { name: 'Azure', slug: 'microsoft-azure' },
      { name: 'Microsoft 365', slug: 'microsoft-office' },
      { name: 'AWS', slug: 'aws' },
      { name: 'Google Cloud', slug: 'google-cloud' },
      { name: 'Adobe', slug: 'adobe' },
    ],
  },
  {
    category: 'Security Solutions',
    brands: [
      { name: 'Microsoft Security', slug: 'microsoft' },
      { name: 'Sophos', slug: 'sophos' },
      { name: 'Fortinet', slug: 'fortinet' },
      { name: 'Palo Alto Networks', slug: 'paloaltonetworks' },
      { name: 'Trend Micro', slug: 'trend-micro' },
    ],
  },
  {
    category: 'Storage & Backup',
    brands: [
      { name: 'Synology', slug: 'synology' },
      { name: 'QNAP', slug: 'qnap' },
      { name: 'Western Digital', slug: 'western-digital' },
      { name: 'Seagate', slug: 'seagate' },
      { name: 'Veeam', slug: 'veeam' },
      { name: 'Veritas', slug: 'veritas' },
      { name: 'Acronis', slug: 'acronis' },
    ],
  },
  {
    category: 'Power & Surveillance',
    brands: [
      { name: 'APC by Schneider Electric', slug: 'schneider-electric' },
      { name: 'Eaton', slug: 'eaton' },
      { name: 'Hikvision', slug: 'hikvision' },
      { name: 'Honeywell', slug: 'honeywell' },
      { name: 'Bosch', slug: 'bosch' },
      { name: 'Dahua', slug: 'dahua' },
    ],
  },
]

export const industries = [
  {
    title: 'Corporate & Enterprise',
    items: ['Corporate Offices', 'Business Parks', 'IT Organizations'],
  },
  {
    title: 'Education',
    items: ['Schools', 'Colleges', 'Universities', 'Training Centers'],
  },
  {
    title: 'Healthcare',
    items: ['Hospitals', 'Clinics', 'Diagnostic Centers'],
  },
  {
    title: 'Manufacturing',
    items: ['Factories', 'Industrial Plants', 'Warehouses'],
  },
  {
    title: 'Retail & Hospitality',
    items: ['Retail Stores', 'Shopping Malls', 'Hotels', 'Restaurants'],
  },
  {
    title: 'Banking & Financial Services',
    items: ['Banks', 'NBFCs', 'Financial Institutions'],
  },
  {
    title: 'Government & Public Sector',
    items: ['Government Departments', 'Public Sector Units', 'Municipal Bodies'],
  },
  {
    title: 'Logistics & Transportation',
    items: ['Warehousing', 'Distribution Centers', 'Transportation Companies'],
  },
  {
    title: 'Residential & Commercial',
    items: ['Apartments', 'Villas', 'Commercial Complexes', 'Gated Communities'],
  },
]

export const whyTrustUs = [
  'Single point of contact for complete IT solutions',
  'Genuine products sourced through authorized channels',
  'Competitive and transparent pricing',
  'Quick procurement and deployment turnaround',
  'Certified and experienced professionals',
  'Flexible AMC and support plans',
  'Reliable onsite and remote support',
  'Proven service delivery standards',
  'Commitment to quality, integrity, and satisfaction',
]

export const slaMatrix = [
  { priority: 'Critical', response: 'Within 2 Hours', resolution: 'Same Business Day' },
  { priority: 'High', response: 'Within 4 Hours', resolution: 'Within 24 Hours' },
  { priority: 'Medium', response: 'Within 8 Business Hours', resolution: '1–2 Business Days' },
  { priority: 'Low', response: 'Next Business Day', resolution: 'As Scheduled' },
]
