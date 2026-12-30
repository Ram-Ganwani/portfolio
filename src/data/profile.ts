import {
  siBitbucket,
  siExpress,
  siGit,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMongoose,
  siMysql,
  siNodedotjs,
  siPostman,
  siRazorpay,
  siRedis,
  siSequelize,
  siSwagger,
  siTypescript,
  siZod,
} from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

export interface Job {
  period: string
  role: string
  company: string
  location: string
  summary: string
  points: string[]
  stack: string[]
}

export interface Project {
  title: string
  label: 'Healthray' | 'Personal'
  year: string
  body: string[]
  highlights?: string[]
  stack: string[]
}

export interface Tech {
  name: string
  icon: SimpleIcon
}

const experience = 'Since Jan 2025'

export const profile = {
  name: 'Ram Ganwani',
  roles: ['Backend Developer', 'Node.js', 'Healthcare SaaS'],
  quote: 'At Bigscal Technologies Pvt. Ltd., I build Node.js APIs for Healthray, a hospital management platform. My work spans patient records, billing, hospital quality metrics, and AI-assisted reporting.',
  email: 'ramganwani20@gmail.com',
  phone: '+91 78283 08380',
  phoneHref: 'tel:+917828308380',
  linkedin: 'https://linkedin.com/in/ram-ganwani-860049254',
  resumeFile: 'Ram_Ganwani_Backend_NodeJs.pdf',
  location: 'Madhya Pradesh, India',
  experience,
  about: [
    'My work starts with the hospital workflow: what a clinician needs in a medical record, what billing staff need on a receipt, or which figures belong in a quality report.',
    'I turn those requirements into database changes, API endpoints, and access rules. I document the endpoints in Swagger and work with frontend developers and QA on releases.',
  ],
  facts: [
    { label: 'Based in', value: 'Madhya Pradesh, India' },
    { label: 'Working at', value: 'Bigscal Technologies Pvt. Ltd., Surat' },
    { label: 'Backend experience', value: experience },
    { label: 'Open to', value: 'Backend roles, on-site or remote' },
  ],
}

// BASE_URL keeps the resume link working on GitHub Pages sub-paths
export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`

// Profile photo is served from public/ so the path also works on GitHub Pages sub-paths
export const photoUrl = `${import.meta.env.BASE_URL}Ram_Ganwani.jpg`

export const technologies: Tech[] = [
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Express', icon: siExpress },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'MySQL', icon: siMysql },
  { name: 'MongoDB', icon: siMongodb },
  { name: 'Redis', icon: siRedis },
  { name: 'Sequelize', icon: siSequelize },
  { name: 'Mongoose', icon: siMongoose },
  { name: 'Swagger', icon: siSwagger },
  { name: 'JWT', icon: siJsonwebtokens },
  { name: 'Zod', icon: siZod },
  { name: 'MCP', icon: siModelcontextprotocol },
  { name: 'Razorpay', icon: siRazorpay },
  { name: 'Postman', icon: siPostman },
  { name: 'Git', icon: siGit },
  { name: 'Bitbucket', icon: siBitbucket },
  { name: 'Linux', icon: siLinux },
]

export const practices = [
  'REST API design',
  'Schema design and indexing',
  'Role-based access',
  'Background jobs (node-cron)',
  'Reports and Excel/CSV exports',
  'WhatsApp and SMS integrations',
]

export const jobs: Job[] = [
  {
    period: 'Jan 2025 – Present',
    role: 'Node.js Developer',
    company: 'Bigscal Technologies Pvt. Ltd.',
    location: 'Surat, Gujarat',
    summary:
      'I build Node.js APIs, design database changes in Sequelize, and contribute reporting tools to Healthray’s AI assistant. My work connects patient registration, clinical records, and the reports hospital staff use.',
    points: [
      'Added mobile number verification for patient registration and an API to link existing patient records to an Ayushman Bharat Health Account (ABHA).',
      'Added inpatient consultant referrals with WhatsApp and SMS notifications so the receiving consultant can be notified when a referral is recorded.',
      'Added audit logs for cancelled bills and edits to inpatient registrations. Corrected how payer details were counted in cash collection reports.',
      'Integrated Razorpay credit purchases with the AI chat billing flow so hospitals can buy credits and track their balance.',
    ],
    stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'MongoDB', 'Redis'],
  },
]

export const projects: Project[] = [
  {
    title: 'Healthray – Hospital Management System',
    label: 'Healthray',
    year: '2025 – Present',
    body: [
      'Healthray is used by 2,500+ hospitals and 1M+ users. My contributions range from modeling what happens during an admission to making those records useful in dashboards, exports, and AI-assisted reports.',
    ],
    highlights: [
      'Clinical records: I designed Sequelize models and migrations for ventilator sessions, surgical implants, medication errors, and incident reports.',
      'Medical records: I linked document requests to patient records for turnaround-time reporting and added an inpatient report organized by diagnosis code (ICD).',
      'Quality dashboard: I built daily snapshots for measures including infection control and critical care, backfilled six months of history, and added Excel and CSV exports.',
      'AI reporting: I added read-only Model Context Protocol (MCP) tools for consultations, admissions, hospital expenses, insurance claims, and consultant referral revenue.',
    ],
    stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'MCP'],
  },
  {
    title: 'User Post Management System',
    label: 'Personal',
    year: '2025',
    body: [
      'A small social API: sign up, log in, post, comment and like. Only the owner can edit or delete a post. Passwords are hashed with bcrypt, requests are validated with Joi, and endpoints are documented in Swagger UI.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Joi', 'Swagger'],
  },
  {
    title: 'Student Management System',
    label: 'Personal',
    year: '2025',
    body: [
      'A server-rendered app for keeping student records with profile photos. Login uses Passport.js with JWT cookies, and routes are protected with middleware.',
    ],
    stack: ['Node.js', 'Express', 'EJS', 'Passport.js', 'Multer'],
  },
]

export const education = {
  period: '2021 – 2025',
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Jawaharlal Institute of Technology, Borawan',
  score: 'CGPA 7.16',
  note: 'Former NCC cadet. Outside work I sing and listen to a lot of music.',
}

export const certifications = [
  { issuer: 'Microsoft', name: 'Azure Fundamentals (AZ-900)' },
  { issuer: 'LinkedIn Learning', name: 'Microsoft Azure Data Scientist (DP-100)' },
  { issuer: 'LinkedIn Learning', name: 'C Programming' },
  { issuer: 'Infosys Springboard', name: 'Programming using Java, Java Foundation, Basics of Python' },
  { issuer: 'HackerRank', name: 'Java (Basic)' },
]

export const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
