export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type SkillCategory =
  | 'All'
  | 'Data Analytics'
  | 'Accounting & Business'
  | 'Digital Marketing'
  | 'Other Tools';

export type SkillStage =
  | 'Professional Experience'
  | 'Practiced'
  | 'Currently Learning';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  stage: SkillStage;
  description: string;
  iconKey: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  timeframe: string;
  featured: boolean;
  summary: string;
  overview: string;
  businessProblem: string;
  analysisApproach: string[];
  keyFindings: string[];
  tools: string[];
  metrics: ProjectMetric[];
  /**
   * Editable URL placeholders — replace empty strings with your live URLs once published.
   */
  links: {
    githubPlaceholder: string;
    liveDashboardPlaceholder: string;
  };
  dashboardData: {
    categorySales: { name: string; sales: number; share: number; profit: number }[];
    regionalSales: { region: string; sales: number; profit: number }[];
    segmentShare: { name: string; share: number; sales: number; color: string }[];
    shipMode: { mode: string; share: number; orders: number; color: string }[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  businessDataBridge: string;
  responsibilities: string[];
  toolsUsed: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  period: string;
  focus: string;
}

export interface JourneyStage {
  id: string;
  step: string;
  title: string;
  phase: string;
  shortDesc: string;
  detail: string;
  iconKey: string;
}

export const PROFILE = {
  name: 'Abhay Pal',
  wordmark: 'ABHAY PAL.',
  tagline: 'Learning. Analyzing. Growing.',
  role: 'Aspiring Data Analyst',
  labels: [
    'Aspiring Data Analyst',
    'Business Intelligence Enthusiast',
    'Analytical Problem Solver',
  ],
  location: 'Bhopal, Madhya Pradesh, India',
  email: 'abhaypal1240@gmail.com',
  phone: '+91 7089576504',
  phoneHref: 'tel:+917089576504',
  resumePdfUrl: '/assets/aistudio/Abhay_Pal_0b7b35d2.pdf',
  resumeFilename: 'Abhay_Pal_Resume.pdf',
  photoUrl: '/assets/aistudio/for_linkdin_bd2357d6.jpeg',
  social: {
    linkedinUrl: 'https://www.linkedin.com/in/abhay-pal-data-analytics/',
    linkedinDisplay: 'linkedin.com/in/abhay-pal-data-analytics',
    githubUrl: 'https://github.com/AbhayPal1240',
    githubDisplay: 'github.com/AbhayPal1240',
  },
  contactIntegration: {
    /**
     * Configure VITE_CONTACT_ENDPOINT in .env to wire this form to Formspree,
     * Resend, Web3Forms, or an Express POST /api/contact route.
     */
    endpointEnvKey: 'VITE_CONTACT_ENDPOINT',
  },
  behavioralSkills: [
    'Analytical Thinking',
    'Problem-Solving',
    'Attention to Detail',
    'Time Management',
    'Communication',
    'Teamwork',
    'Willingness to Learn',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SKILLS: SkillItem[] = [
  // DATA ANALYTICS
  {
    name: 'Advanced Excel',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Pivot tables, lookups, data validation, cleaning, and structured financial reporting.',
    iconKey: 'table',
  },
  {
    name: 'Excel Dashboards',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Interactive KPI summaries, slicers, and dynamic charts for business tracking.',
    iconKey: 'layout-dashboard',
  },
  {
    name: 'SQL',
    category: 'Data Analytics',
    stage: 'Currently Learning',
    description: 'Querying relational datasets using joins, aggregations, filtering, and grouping.',
    iconKey: 'database',
  },
  {
    name: 'Power BI',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Data modeling, interactive executive visuals, slicers, and foundational DAX measures.',
    iconKey: 'bar-chart',
  },
  {
    name: 'Core Python',
    category: 'Data Analytics',
    stage: 'Currently Learning',
    description: 'Core syntax, data structures, and foundational scripting for analytical workflows.',
    iconKey: 'code',
  },
  {
    name: 'Data Cleaning',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Standardizing messy records, resolving duplicates, and validating financial fields.',
    iconKey: 'sparkles',
  },
  {
    name: 'Data Analysis',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Translating raw sales and ledger figures into structured operational findings.',
    iconKey: 'search',
  },
  {
    name: 'Data Visualization',
    category: 'Data Analytics',
    stage: 'Practiced',
    description: 'Selecting clear charts to highlight category trends, regional leaders, and margins.',
    iconKey: 'pie-chart',
  },

  // ACCOUNTING AND BUSINESS
  {
    name: 'Tally Prime',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Day-to-day company accounting, voucher entries, and ledger administration.',
    iconKey: 'calculator',
  },
  {
    name: 'GST Filing',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Timely return preparation, tax reconciliation, and statutory compliance.',
    iconKey: 'file-check',
  },
  {
    name: 'Bookkeeping',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Maintaining accurate transaction logs supporting month-end and year-end closing.',
    iconKey: 'book-open',
  },
  {
    name: 'Ledger Management',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Structuring party accounts, expense heads, and trial balance verification.',
    iconKey: 'layers',
  },
  {
    name: 'Account Reconciliation',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Cross-checking bank statements, vendor bills, and ledger entries for discrepancies.',
    iconKey: 'git-compare',
  },
  {
    name: 'Accounts Payable',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Tracking supplier invoices, approval schedules, and timely payment disbursements.',
    iconKey: 'arrow-up-right',
  },
  {
    name: 'Accounts Receivable',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Monitoring customer collections, aging balances, and payment follow-ups.',
    iconKey: 'arrow-down-left',
  },
  {
    name: 'Invoice Management',
    category: 'Accounting & Business',
    stage: 'Professional Experience',
    description: 'Preparing GST-compliant invoices, credit notes, and billing records.',
    iconKey: 'receipt',
  },

  // DIGITAL MARKETING
  {
    name: 'SEO',
    category: 'Digital Marketing',
    stage: 'Currently Learning',
    description: 'On-page structure, keyword intent, and organic search visibility fundamentals.',
    iconKey: 'globe',
  },
  {
    name: 'Content Marketing',
    category: 'Digital Marketing',
    stage: 'Currently Learning',
    description: 'Structuring informative content aligned with audience questions and conversion goals.',
    iconKey: 'pen-tool',
  },
  {
    name: 'Social Media Marketing',
    category: 'Digital Marketing',
    stage: 'Currently Learning',
    description: 'Campaign planning, engagement analysis, and audience channel strategy.',
    iconKey: 'share',
  },

  // OTHER TOOLS
  {
    name: 'Microsoft Office',
    category: 'Other Tools',
    stage: 'Professional Experience',
    description: 'Word, PowerPoint, and Excel for executive documentation and business reviews.',
    iconKey: 'briefcase',
  },
  {
    name: 'Generative AI',
    category: 'Other Tools',
    stage: 'Currently Learning',
    description: 'Applying modern AI workflows to accelerate research, formulas, and productivity.',
    iconKey: 'cpu',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'global-superstore-powerbi',
    title: 'Global Superstore Sales Analysis Dashboard',
    subtitle: 'Interactive Power BI Sales & Profitability Intelligence',
    category: 'Business Intelligence · Power BI',
    timeframe: '2026 · Hands-on Analytics Project',
    featured: true,
    summary:
      'Developed an interactive Power BI dashboard using the Global Superstore dataset to analyze sales performance across categories, regions, customer segments and shipping methods.',
    overview:
      'An end-to-end business intelligence dashboard built in Microsoft Power BI to inspect multi-region retail operations across 12.64M in sales and 178K units sold. Designed to help decision-makers rapidly evaluate top revenue categories, regional profitability, customer segment behavior, and logistics reliance.',
    businessProblem:
      'Multi-region retail teams often struggle to see which product categories drive top-line growth versus net profit, which regional markets outperform expectations, and how heavily fulfillment depends on specific shipping modes and discounting.',
    analysisApproach: [
      'Imported and cleaned the Global Superstore transactional dataset, standardizing dates, categories, regions, and numeric fields.',
      'Authored foundational DAX measures to compute Total Sales (12.64M), Total Profit (1.47M), Total Quantity (178K), and Discount metrics.',
      'Built comparative bar, column, pie, and donut visuals to dissect performance by Category, Region, Customer Segment, and Ship Mode.',
      'Configured cross-filtering across KPI cards and visual panels so stakeholders can slice performance dynamically.',
    ],
    keyFindings: [
      'Technology leads all product categories, generating 37.5% of total sales (~4.74M) ahead of Furniture and Office Supplies.',
      'Central is the highest-selling region globally, acting as the primary anchor for sales volume.',
      'The Consumer segment dominates order volume and revenue compared to Corporate and Home Office customers.',
      'Standard Class shipping accounts for approximately 60% of total sales, highlighting operational reliance on cost-efficient delivery.',
    ],
    tools: [
      'Microsoft Power BI',
      'DAX (Basics)',
      'Data Visualization',
      'Data Analysis',
      'Business Intelligence',
    ],
    metrics: [
      { label: 'Total Sales', value: '$12.64M', context: 'Global retail revenue' },
      { label: 'Total Profit', value: '$1.47M', context: '11.6% net margin' },
      { label: 'Total Quantity', value: '178K', context: 'Units fulfilled' },
      { label: 'Technology Share', value: '37.5%', context: 'Top category leader' },
    ],
    links: {
      githubPlaceholder: '', // Replace with your GitHub repository URL when ready
      liveDashboardPlaceholder: '', // Replace with your Power BI Service / NovyPro URL when ready
    },
    dashboardData: {
      categorySales: [
        { name: 'Technology', sales: 4.74, share: 37.5, profit: 0.66 },
        { name: 'Furniture', sales: 4.11, share: 32.5, profit: 0.29 },
        { name: 'Office Supplies', sales: 3.79, share: 30.0, profit: 0.52 },
      ],
      regionalSales: [
        { region: 'Central', sales: 2.82, profit: 0.31 },
        { region: 'South', sales: 1.60, profit: 0.14 },
        { region: 'North', sales: 1.25, profit: 0.19 },
        { region: 'Oceania', sales: 1.10, profit: 0.12 },
        { region: 'SE Asia', sales: 0.88, profit: 0.02 },
        { region: 'West', sales: 0.73, profit: 0.11 },
      ],
      segmentShare: [
        { name: 'Consumer', share: 51.5, sales: 6.51, color: '#3B82F6' },
        { name: 'Corporate', share: 30.2, sales: 3.82, color: '#22D3EE' },
        { name: 'Home Office', share: 18.3, sales: 2.31, color: '#8B5CF6' },
      ],
      shipMode: [
        { mode: 'Standard Class', share: 60.0, orders: 106.8, color: '#3B82F6' },
        { mode: 'Second Class', share: 20.3, orders: 36.1, color: '#22D3EE' },
        { mode: 'First Class', share: 14.5, orders: 25.8, color: '#8B5CF6' },
        { mode: 'Same Day', share: 5.2, orders: 9.3, color: '#64748B' },
      ],
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'shiv-electronics',
    role: 'Junior Accountant',
    company: 'Shiv Electronics',
    location: 'Bhopal, Madhya Pradesh',
    period: 'December 2023 – August 2026',
    summary:
      'Managed end-to-end accounting records, GST compliance, reconciliations, and Excel financial reporting for business operations.',
    businessDataBridge:
      'Working directly with daily invoices, supplier ledgers, tax filings, and month-end closings built my intuition for data accuracy, reconciliation logic, anomaly spotting, and how structured numbers guide real business decisions.',
    responsibilities: [
      'Managed company accounts in Tally Prime, including bookkeeping, ledger management, and account reconciliation.',
      'Handled account reconciliation across bank statements, vendor accounts, and internal ledger balances.',
      'Filed GST returns on time and ensured strict compliance with statutory tax regulations.',
      'Managed accounts payable and accounts receivable, tracking outgoing payments and customer collections.',
      'Handled invoice management, billing accuracy, and systematic payment tracking.',
      'Maintained accurate financial records and supported month-end and year-end closing activities.',
      'Prepared and cleaned financial data in Microsoft Excel for management reporting and review.',
    ],
    toolsUsed: [
      'Tally Prime',
      'Microsoft Excel',
      'GST Portal & Compliance',
      'Ledger & Reconciliation',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mba',
    degree: 'Master of Business Administration (MBA)',
    institution: 'Barkatullah University, Bhopal',
    location: 'Bhopal, MP',
    status: 'Pursuing',
    period: 'Expected 2027',
    focus: 'Strengthening business strategy, management perspective, and analytical decision-making.',
  },
  {
    id: 'bcom',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Barkatullah University, Bhopal',
    location: 'Bhopal, MP',
    status: 'Completed',
    period: '2024',
    focus: 'Core foundation in accounting, finance, economics, taxation, and commercial operations.',
  },
  {
    id: 'copa',
    degree: 'ITI Certification — Computer Operator & Programming Assistant (COPA)',
    institution: 'Government ITI, Bhopal',
    location: 'Bhopal, MP',
    status: 'Completed',
    period: '2022',
    focus: 'Practical computer applications, office productivity software, and foundational programming concepts.',
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary (12th) — Commerce',
    institution: 'Brilliant Convent High School',
    location: 'Bhopal, MP',
    status: 'Completed',
    period: '2021',
    focus: 'Accountancy, business studies, and quantitative commercial fundamentals.',
  },
  {
    id: 'secondary',
    degree: 'Secondary School (10th)',
    institution: 'Brilliant Convent High School',
    location: 'Bhopal, MP',
    status: 'Completed',
    period: '2019',
    focus: 'General academic foundation in mathematics, science, and communication.',
  },
];

export const TRAINING = {
  program: 'Data Analytics & Digital Marketing',
  institute: 'Cybrom Technology Pvt. Ltd., Bhopal',
  period: 'July 2026 – Present',
  status: 'Ongoing Training',
  description:
    'Developing practical analytical and technical skills through professional training, structured assignments, and hands-on reporting projects.',
  note: 'Currently in progress — actively completing module exercises, SQL practice queries, Power BI dashboards, and Python fundamentals.',
  topics: [
    'Advanced Excel',
    'SQL',
    'Power BI',
    'Python',
    'Data Cleaning',
    'Data Analysis',
    'Data Visualization',
    'Digital Marketing',
    'Generative AI',
  ],
};

export const LEARNING_JOURNEY: JourneyStage[] = [
  {
    id: 'accounting',
    step: '01',
    title: 'Accounting',
    phase: 'Foundation',
    shortDesc: 'Financial records, ledgers & reconciliations',
    detail:
      'Started with real-world bookkeeping, GST compliance, and Tally Prime operations at Shiv Electronics — learning why every single number must tie back to truth.',
    iconKey: 'calculator',
  },
  {
    id: 'business-knowledge',
    step: '02',
    title: 'Business Knowledge',
    phase: 'Commerce & MBA',
    shortDesc: 'Understanding revenue, cost & operations',
    detail:
      'Combining a B.Com degree with an ongoing MBA to connect raw metrics to margins, receivables, cash flow, and operational efficiency.',
    iconKey: 'briefcase',
  },
  {
    id: 'data-analytics',
    step: '03',
    title: 'Data Analytics',
    phase: 'Mindset Shift',
    shortDesc: 'Asking sharper questions with evidence',
    detail:
      'Transitioning from recording historical transactions to exploring patterns, diagnosing bottlenecks, and framing clear analytical hypotheses.',
    iconKey: 'compass',
  },
  {
    id: 'excel',
    step: '04',
    title: 'Excel',
    phase: 'Core Analysis',
    shortDesc: 'Cleaning datasets & interactive summaries',
    detail:
      'Advancing from routine financial sheets to structured data cleaning, pivot reporting, lookup models, and dynamic Excel dashboards.',
    iconKey: 'table',
  },
  {
    id: 'sql',
    step: '05',
    title: 'SQL',
    phase: 'Data Retrieval',
    shortDesc: 'Querying & aggregating structured tables',
    detail:
      'Building fluency in relational queries, joins, filtering, and grouped aggregations to extract exact business subsets cleanly.',
    iconKey: 'database',
  },
  {
    id: 'power-bi',
    step: '06',
    title: 'Power BI',
    phase: 'Visualization',
    shortDesc: 'Executive KPIs & interactive dashboards',
    detail:
      'Designing decision-ready dashboards like Global Superstore Sales Analysis with DAX basics, regional slicing, and category breakdowns.',
    iconKey: 'bar-chart',
  },
  {
    id: 'python',
    step: '07',
    title: 'Python',
    phase: 'Automation & Depth',
    shortDesc: 'Core scripting for scalable analysis',
    detail:
      'Developing Core Python programming fundamentals to support repeatable data cleaning, logic, and future analytical automation.',
    iconKey: 'code',
  },
  {
    id: 'business-intelligence',
    step: '08',
    title: 'Business Intelligence',
    phase: 'Career Goal',
    shortDesc: 'Turning data into confident decisions',
    detail:
      'Bringing together accounting rigor, commercial context, and modern analytics tooling to deliver clear, trustworthy insights for growing teams.',
    iconKey: 'trending-up',
  },
];
