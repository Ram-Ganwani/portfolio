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

const experience = '2+ years experience'

export const profile = {
  name: 'Ram Ganwani',
  roles: ['Backend Developer', 'Node.js', 'Healthcare SaaS'],
  quote: '“I care about the boring parts: correct data, safe access and queries that stay fast.”',
  email: 'ramganwani20@gmail.com',
  phone: '+91 78283 08380',
  phoneHref: 'tel:+917828308380',
  linkedin: 'https://linkedin.com/in/ram-ganwani-860049254',
  resumeFile: 'Ram_Ganwani_Backend_NodeJs.pdf',
  location: 'Madhya Pradesh, India',
  experience,
  about: [
    'I’m a backend developer at Healthray Technologies in Surat. I write the Node.js services behind a hospital management system that around 2,500 hospitals use for OPD, IPD, billing, pharmacy and medical records.',
    'Most of my time goes into APIs, MySQL and MongoDB work, and reports. Lately I’ve been building an MCP server so our AI assistant can read hospital data without being able to touch anything it shouldn’t.',
  ],
  facts: [
    { label: 'Based in', value: 'Madhya Pradesh, India' },
    { label: 'Working at', value: 'Healthray Technologies, Surat' },
    { label: 'Experience', value: `${experience}, backend` },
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
    company: 'Healthray Technologies Pvt. Ltd.',
    location: 'Surat, Gujarat',
    summary:
      'I work across most of the product: clinical modules, billing, reports, patient login and the newer AI features. The platform serves around 1M users and handles about 2,000 requests a second.',
    points: [
      'Built the MCP server our AI assistant uses to look up OPD visits, bills, receipts and audit logs. Every tool is read-only and limited to the hospital in the user’s token.',
      'Added credit-based billing for the AI chat: plans, Razorpay payments, and a balance that goes down as a hospital uses the chat.',
      'Wrote the scheduled jobs behind the quality-metrics dashboard, including a six-month backfill and Excel/CSV export.',
      'Shipped the medical records (MRD), OT implant, incident and complaint modules, from migrations and models to role permissions and Swagger docs.',
      'Added mobile OTP and JWT login for the patient app, and WhatsApp and SMS notifications for consultant referrals.',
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
      'A cloud platform that around 2,500 hospitals use for OPD, IPD, EMR, lab, pharmacy, billing and insurance, with each hospital’s data kept separate. I work on its Node.js backend.',
    ],
    highlights: [
      'MCP server that lets the AI assistant look up OPD visits, bills and audit logs through read-only tools, always limited to the hospital in the user’s JWT.',
      'Quality-metrics dashboard built on daily snapshot jobs, with a six-month backfill and Excel/CSV export.',
      'Credits for the AI chat: plans bought through Razorpay and used up as staff talk to the assistant.',
      'Medical records (MRD) and OT implant modules, from migrations and permissions to Swagger docs.',
    ],
    stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'MongoDB', 'Redis', 'MCP', 'Razorpay'],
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
