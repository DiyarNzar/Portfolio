// ════════════════════════════════════════════════
// Portfolio Data — Single Source of Truth
// All hardcoded content extracted here for mapping
// ════════════════════════════════════════════════

/* ── Types ── */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: { label: string; color: string }[];
  icon: string;
  gradient: string;
  codePreview: string[];
  badge: string;
  badgeGradient: string;
  secondBadge?: { label: string; color: string };
  githubUrl: string;
  liveUrl?: string;
  comingSoon?: boolean;
  hidden?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  company?: string;
  description: string;
  color: string;
  iconName?: string;
  isCurrent?: boolean;
}

/* ── Skills & Bento Grid Data ── */

export interface SkillEntry {
  name: string;
  detail: string;
  level: number;
  iconName?: string;
  emoji?: string;
  color?: string;
}

export interface ToolEntry {
  name: string;
  iconName: string;
  color: string;
}

export const securitySkills: SkillEntry[] = [
  {
    name: 'Kali Linux',
    detail: 'Security Tools, Pen Testing',
    level: 2,
    iconName: 'Shield',
    color: 'text-red-400',
  },
  {
    name: 'Networking',
    detail: 'TCP/IP, LAN/WAN, Config',
    level: 2,
    iconName: 'Wifi',
    color: 'text-green-400',
  },
];

export const coreStackSkills: SkillEntry[] = [
  { name: 'Java', detail: 'OOP, Logic, Data Structures', level: 3, emoji: '☕' },
  { name: 'Flutter / Dart', detail: 'Mobile, Cross-Platform', level: 1.5, emoji: '📱' },
  { name: 'Oracle DB / SQL', detail: 'Relational Databases', level: 2.5, emoji: '🗄️' },
];

export const aiAgentSkills: SkillEntry[] = [
  {
    name: 'Prompt Engineering',
    detail: 'Iterative Refinement, Advanced Techniques',
    level: 2,
    iconName: 'Sparkles',
    color: 'text-violet-400',
  },
  {
    name: 'LLM Frameworks',
    detail: 'LangChain, AutoGPT, Semantic Kernel',
    level: 3,
    iconName: 'Blocks',
    color: 'text-blue-400',
  },
  {
    name: 'Vector Databases',
    detail: 'Pinecone, Chroma, Milvus',
    level: 2,
    iconName: 'Database',
    color: 'text-cyan-400',
  },
  {
    name: 'Agentic Workflows',
    detail: 'Tool Use, Plan-and-Execute, Goal Mgmt',
    level: 2,
    iconName: 'Workflow',
    color: 'text-emerald-400',
  },
];

export const tools: ToolEntry[] = [
  { name: 'VS Code', iconName: 'Code2', color: 'text-blue-400' },
  { name: 'Terminal', iconName: 'Terminal', color: 'text-green-400' },
  { name: 'Windows', iconName: 'HardDrive', color: 'text-cyan-400' },
  { name: 'OpenAI API', iconName: 'Sparkles', color: 'text-emerald-400' },
  { name: 'Databases', iconName: 'Database', color: 'text-yellow-400' },
  { name: 'Vercel', iconName: 'Globe', color: 'text-white' },
  { name: 'Pinecone', iconName: 'TreePine', color: 'text-teal-400' },
  { name: 'LLMs', iconName: 'BrainCircuit', color: 'text-violet-400' },
  { name: 'Hugging Face', iconName: 'Smile', color: 'text-amber-400' },
];

/* ── Site Config ── */

export const siteConfig = {
  name: 'Diyar Nzar',
  title: 'Diyar Nzar | ISE Student & IT Specialist',
  description:
    'Diyar Nzar — 3rd Year Information Systems Engineering Student & IT Specialist from Soran, Kurdistan. Skilled in Java, Kali Linux, Networking, and IT Support with 2+ years of professional experience.',
  keywords: [
    'Diyar Nzar',
    'ISE Student',
    'IT Support Soran',
    'Java Developer',
    'Kurdistan Tech',
    'Information Systems Engineering',
    'Kali Linux',
    'Networking',
    'IT Specialist',
    'Portfolio',
    'Web Developer',
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://diyarnzar.tech',
  email: 'Diyarnzar11@gmail.com',
  phone: '+964 750 343 0171',
  location: 'Soran, Hawler, Kurdistan',
  github: 'https://github.com/DiyarNzar',
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    'https://linkedin.com/in/diyar-nzar',
  instagram: 'https://instagram.com/diyar.nzar.9',
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',
  roles: ['Student', 'IT Specialist', 'Developer', 'Problem Solver'],
} as const;

/* ── Projects ── */

export const projects: Project[] = [
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    subtitle: 'Next.js Full-Stack Application • Academic Project',
    description:
      'A full-featured QR code generator with real-time customization, multi-type support (URL, Text, WiFi, vCard), color and error-correction controls, and client-side PNG export. Built with React 19 and Tailwind CSS 4.',
    tags: [
      { label: 'Next.js 16', color: 'slate' },
      { label: 'React 19', color: 'sky' },
      { label: 'TypeScript', color: 'blue' },
      { label: 'Tailwind 4.0', color: 'cyan' },
    ],
    icon: 'QrCode',
    gradient: 'from-violet-950 via-slate-900 to-indigo-950',
    codePreview: [
      "import { QRCodeSVG } from 'qrcode.react';",
      '',
      'const QRGenerator: FC = () => {',
      "  const [data, setData] = useState('');",
      '',
      '  return (',
      '    <QRCodeSVG value={data} />',
      '  );',
      '};',
    ],
    badge: '⭐ Featured',
    badgeGradient: 'from-violet-500 to-indigo-500',
    githubUrl: 'https://github.com/DiyarNzar/qr-generator',
    comingSoon: true,
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    subtitle: 'Next.js 16 App • Personal Project',
    description:
      "The site you're on now! A glassmorphism-styled portfolio with embedded live tools, interactive terminal, animated bento grid, Framer Motion animations, and dark/light theme toggle.",
    tags: [
      { label: 'Next.js 16', color: 'slate' },
      { label: 'Tailwind 4', color: 'cyan' },
      { label: 'TypeScript', color: 'blue' },
      { label: 'Framer Motion', color: 'purple' },
    ],
    icon: 'LayoutDashboard',
    gradient: 'from-cyan-950 via-slate-900 to-blue-950',
    codePreview: [
      '<section id="hero">',
      '  <h1 className="gradient-text">',
      "    Hi, I'm Diyar Nzar",
      '  </h1>',
      '',
      '  <BentoSkills />',
      '  <QrTool />',
      '  <Terminal />',
      '</section>',
    ],
    badge: 'This Site',
    badgeGradient: 'from-cyan-500 to-blue-500',
    githubUrl: 'https://github.com/DiyarNzar/portfolio',
  },
];

/* ── Timeline Events ── */

export const timelineEvents: TimelineEvent[] = [
  {
    year: '2020 - Present',
    title: 'Freelance IT Support Specialist',
    company: 'Independent / Personal Network',
    description:
      'Began my technical journey by providing practical IT support for family and friends. Diagnosed hardware issues, optimized systems, and managed software troubleshooting, which built my core problem-solving skills before entering university.',
    color: 'orange',
    iconName: 'Briefcase',
    isCurrent: true,
  },
  {
    year: '2023 - Present',
    title: 'BSc. Information Systems Engineering (ISE)',
    company: 'Erbil Technical Engineering College',
    description:
      'Currently pursuing my degree, focusing on core engineering principles. Building an intermediate-to-advanced foundation in Programming, Network Architecture, and Database Management, and consistently applying these concepts to real-world projects.',
    color: 'cyan',
    iconName: 'GraduationCap',
    isCurrent: true,
  },
];
