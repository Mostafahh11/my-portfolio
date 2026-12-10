export type SkillCategory =
  | "All"
  | "AI & ML"
  | "Flutter & Web"
  | "Backend & DB"
  | "Data & BI";

export type SkillIconKey =
  | "flutter"
  | "dart"
  | "bloc"
  | "react"
  | "javascript"
  | "htmlcss"
  | "nextjs"
  | "python"
  | "pytorch"
  | "opencv"
  | "mediapipe"
  | "llm"
  | "fastapi"
  | "nodejs"
  | "postgresql"
  | "mysql"
  | "sqlite"
  | "pandas"
  | "powerbi"
  | "docker";

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, "All">;
  iconKey: SkillIconKey;
  featured?: boolean;
  level: string;
}

export interface CvSkillGroup {
  title: string;
  items: string[];
}

export type ProjectCategory =
  | "All"
  | "AI & ML"
  | "Full-Stack"
  | "Flutter & Apps"
  | "Data Analysis";

export interface ProjectScreen {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProjectCategory, "All">;
  image: string;
  gallery?: ProjectScreen[];
  badge: string;
  tech: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  tags: string[];
}

export interface PillarItem {
  title: string;
  description: string;
  tags: string[];
}

export interface ProfileStat {
  value: string;
  label: string;
}

export interface ProfileData {
  brand: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  greeting: string;
  headline: string;
  aboutIntro: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  cvUrl?: string;
  stats: ProfileStat[];
}

export interface PortfolioData {
  profile: ProfileData;
  pillars: PillarItem[];
  skills: SkillItem[];
  cvSkillGroups: CvSkillGroup[];
  projects: ProjectItem[];
  educationTimeline: TimelineItem[];
  focusTimeline: TimelineItem[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export const profile: ProfileData = {
  brand: "<MH/>",
  firstName: "Mostafa",
  lastName: "Hassan",
  fullName: "Mostafa Hassan",
  role: "Mobile Developer · AI Engineer · Data Analyst",
  greeting: "Hello, I'm",
  headline:
    "Software Developer with experience in Frontend Development (React & Next.js), Backend Development (FastAPI & Express), and Flutter Applications — specializing in Machine Learning, Deep Learning, Data Analysis, Generative AI, and RAG Systems.",
  aboutIntro:
    "I'm a Computer Science developer from MTI University building cross-platform Flutter mobile & desktop applications, full-stack Next.js & FastAPI web platforms, and applied AI systems across Computer Vision, Generative AI, and Retrieval-Augmented Generation (RAG), alongside Data Analysis and Power BI dashboards.",
  location: "Cairo, Egypt",
  availability: "Open to Mobile, AI & Full-Stack Opportunities",
  email: "mostafahassansaadeldeen@gmail.com",
  phone: "01008838220",
  github: "https://github.com/Mostafahh11",
  linkedin: "https://www.linkedin.com/in/mostafa-hassan-711569314",
  stats: [
    { value: "8+", label: "Shipped Projects" },
    { value: "4", label: "Core Domains" },
    { value: "20+", label: "Tools & Frameworks" },
    { value: "MTI", label: "B.Sc. Computer Science" },
  ],
};

export const pillars: PillarItem[] = [
  {
    title: "AI, Computer Vision & GenAI",
    description:
      "Building PyTorch deep learning models, OpenCV & MediaPipe real-time vision pipelines, and Generative AI / RAG backends powered by FastAPI.",
    tags: ["PyTorch", "OpenCV", "MediaPipe", "GenAI & RAG"],
  },
  {
    title: "Flutter & Full-Stack Web",
    description:
      "Developing cross-platform mobile and Windows desktop apps in Flutter (BLoC/Cubit, SQLite) alongside production Next.js, React, Node.js, and FastAPI web platforms.",
    tags: ["Flutter", "Next.js", "React", "FastAPI"],
  },
  {
    title: "Data Analysis & BI",
    description:
      "Cleaning datasets with Pandas, NumPy, and Power Query, building custom DAX KPIs, and designing dark-themed interactive Power BI dashboards.",
    tags: ["Pandas & NumPy", "Power BI", "DAX", "SQL"],
  },
];

export const skills: SkillItem[] = [
  {
    id: "flutter",
    name: "Flutter",
    category: "Flutter & Web",
    iconKey: "flutter",
    featured: true,
    level: "Cross-Platform Mobile & Desktop",
  },
  {
    id: "python",
    name: "Python",
    category: "AI & ML",
    iconKey: "python",
    featured: true,
    level: "AI, Backend & Data",
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "AI & ML",
    iconKey: "pytorch",
    level: "Deep Learning & Vision",
  },
  {
    id: "genai-rag",
    name: "GenAI & RAG",
    category: "AI & ML",
    iconKey: "llm",
    featured: true,
    level: "LLMs & Retrieval Pipelines",
  },
  {
    id: "dart",
    name: "Dart",
    category: "Flutter & Web",
    iconKey: "dart",
    level: "Mobile & Desktop",
  },
  {
    id: "bloc-cubit",
    name: "BLoC & Cubit",
    category: "Flutter & Web",
    iconKey: "bloc",
    level: "State Management",
  },
  {
    id: "react",
    name: "React.js",
    category: "Flutter & Web",
    iconKey: "react",
    level: "Frontend UI",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Flutter & Web",
    iconKey: "javascript",
    level: "Frontend & Express",
  },
  {
    id: "html-css",
    name: "HTML & CSS",
    category: "Flutter & Web",
    iconKey: "htmlcss",
    level: "Responsive Design",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Flutter & Web",
    iconKey: "nextjs",
    featured: true,
    level: "Full-Stack React Framework",
  },
  {
    id: "opencv",
    name: "OpenCV",
    category: "AI & ML",
    iconKey: "opencv",
    level: "Computer Vision",
  },
  {
    id: "mediapipe",
    name: "MediaPipe",
    category: "AI & ML",
    iconKey: "mediapipe",
    level: "Pose & Motion Tracking",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend & DB",
    iconKey: "fastapi",
    level: "Python REST APIs",
  },
  {
    id: "nodejs",
    name: "Node.js / Express",
    category: "Backend & DB",
    iconKey: "nodejs",
    level: "REST APIs & JWT",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Backend & DB",
    iconKey: "postgresql",
    level: "Relational DB",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Backend & DB",
    iconKey: "mysql",
    level: "Query Optimization",
  },
  {
    id: "sqlite",
    name: "SQLite",
    category: "Backend & DB",
    iconKey: "sqlite",
    level: "Offline & Desktop DB",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Backend & DB",
    iconKey: "docker",
    level: "Containerization",
  },
  {
    id: "pandas",
    name: "Pandas & NumPy",
    category: "Data & BI",
    iconKey: "pandas",
    level: "EDA & Data Cleaning",
  },
  {
    id: "powerbi",
    name: "Power BI & DAX",
    category: "Data & BI",
    iconKey: "powerbi",
    level: "BI Dashboards & ETL",
  },
];

export const cvSkillGroups: CvSkillGroup[] = [
  {
    title: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "Computer Vision",
      "OpenCV",
      "MediaPipe",
      "Generative AI",
      "RAG Systems",
    ],
  },
  {
    title: "Flutter & Dart",
    items: [
      "Cross-platform Mobile & Desktop",
      "BLoC & Cubit State Management",
      "SQFlite & SQLite",
    ],
  },
  {
    title: "Frontend Development",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Responsive & RTL Design",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    title: "Data Analysis & Visualization",
    items: [
      "Pandas",
      "NumPy",
      "EDA",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Power BI",
      "Excel",
    ],
  },
  {
    title: "Databases",
    items: [
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "SQL",
      "Database Design",
      "Query Optimization",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "center-hub",
    title: "Center HUB",
    shortDescription:
      "Flutter Windows Desktop system replacing paper workflows for multi-classroom tutoring centers with a live 3D room map and 200+ students per session.",
    fullDescription:
      "A high-performance Windows Desktop management platform built with Flutter and SQLite to run multi-classroom tutoring centers — handling live room capacity maps, weekly timetables, fast student registration, partial payments, teacher payouts, and Excel reporting.",
    category: "Flutter & Apps",
    image: "/images/projects/thumb-center-hub.jpg",
    gallery: [
      {
        src: "/images/projects/screens/center-hub/classroom-map.jpg",
        caption: "3D Classroom Capacity Map & Live Counter",
      },
      {
        src: "/images/projects/screens/center-hub/registration.png",
        caption: "Fast Student Registration & Exemption Controls",
      },
      {
        src: "/images/projects/screens/center-hub/daily-income.png",
        caption: "Daily Income, Teacher Envelopes & Outstanding Balances",
      },
      {
        src: "/images/projects/screens/center-hub/timetable.png",
        caption: "Weekly Schedule & Multi-Classroom Timetable",
      },
    ],
    badge: "Flutter Desktop · SQLite",
    tech: ["Flutter", "Dart", "BLoC & Cubit", "SQLite", "SQL", "Excel"],
    highlights: [
      "Replaced paper-based workflows across timetables, student registration, payments, and teacher payouts.",
      "Indexed SQLite schema (WAL mode, migrations, audit log) and lazily rendered registration grid built for 200+ students per session.",
      "Handled partial payments, exemptions, and refunds with price snapshots so historical reports never change, plus multi-sheet Excel exports.",
    ],
    featured: true,
  },
  {
    id: "defect-detect-steel-scan",
    title: "Defect Detect — Steel Scan",
    shortDescription:
      "End-to-end steel surface defect detection pairing a Flutter inspection mobile app with a PyTorch & FastAPI vision backend.",
    fullDescription:
      "An applied Computer Vision & Mobile quality-control system where inspectors capture or upload steel surface images from mobile and receive automated deep learning defect classifications served via Python FastAPI/Flask.",
    category: "AI & ML",
    image: "/images/projects/thumb-defect-detect.jpg",
    gallery: [
      {
        src: "/images/projects/screens/defect-detect/mobile-home.png",
        caption: "Inspector Dashboard — Daily Scan Quota & Success Rate",
      },
    ],
    badge: "Flutter + PyTorch",
    tech: [
      "Flutter",
      "FastAPI",
      "PyTorch",
      "OpenCV",
      "Albumentations",
      "Google Sign-In",
    ],
    highlights: [
      "Flutter mobile client using HTTP, ImagePicker, shared_preferences, and Google Sign-In.",
      "FastAPI / Flask inference server handling image payloads and JSON prediction responses.",
      "Computer vision preprocessing and augmentation pipeline using PyTorch, OpenCV, NumPy, Matplotlib, and Albumentations.",
    ],
    githubUrl: "https://github.com/Mostafahh11",
    featured: true,
  },
  {
    id: "dr-hassan-saad",
    title: "DR Hassan Saad",
    shortDescription:
      "Full-stack Arabic educational platform with gated lectures, recharge-code & e-wallet top-ups, searchable articles, and student progress tracking.",
    fullDescription:
      "A comprehensive dark-themed educational web platform for Arabic language learning (Preparatory & Secondary stages) under DR Hassan Saad — featuring grade-level tracks, paid/locked video lectures, searchable grammar & literature articles, a digital wallet supporting center codes, Vodafone Cash & InstaPay, and a personal student dashboard.",
    category: "Full-Stack",
    image: "/images/projects/thumb-arabic-lms.jpg",
    gallery: [
      {
        src: "/images/projects/screens/lms/hero.jpg",
        caption: "DR Hassan Saad — Landing Hero & Student Metrics",
      },
      {
        src: "/images/projects/screens/lms/grades.jpg",
        caption: "Preparatory & Secondary Grade Selection",
      },
      {
        src: "/images/projects/screens/lms/dashboard.jpg",
        caption: "Student Profile, Progress Ring & Digital Wallet",
      },
      {
        src: "/images/projects/screens/lms/wallet.jpg",
        caption: "Wallet Recharge (Codes, Vodafone Cash, InstaPay)",
      },
      {
        src: "/images/projects/screens/lms/lectures.jpg",
        caption: "Categorized Lectures & Purchase Flow",
      },
      {
        src: "/images/projects/screens/lms/articles.png",
        caption: "Searchable Grammar & Literature Articles",
      },
    ],
    badge: "Arabic Educational Platform",
    tech: ["Next.js", "React", "REST APIs", "Responsive RTL", "Wallet System"],
    highlights: [
      "Built multi-stage Arabic learning journeys covering Preparatory & Secondary grades with dedicated curriculum tracks.",
      "Implemented digital wallet top-up flows supporting recharge codes, Vodafone Cash, and InstaPay alongside lecture unlocking.",
      "Created searchable Arabic articles, student progress analytics, and WhatsApp support integration.",
    ],
    featured: true,
  },
  {
    id: "gym-app",
    title: "GYM-App (IRON PULSE)",
    shortDescription:
      "Offline-first gym management desktop & mobile app with live KPI analytics, membership plans, freeze tracking, and invoicing.",
    fullDescription:
      "A sleek dark-red gym operations system built with Flutter, BLoC & Cubit state management, and SQFlite local persistence — covering member check-ins, weekly attendance charts, staff roles, membership tiers, freeze quotas, and cash/card invoices.",
    category: "Flutter & Apps",
    image: "/images/projects/thumb-iron-pulse.jpg",
    gallery: [
      {
        src: "/images/projects/screens/gym/dashboard.png",
        caption: "Executive Dashboard — KPIs, Attendance Chart & Check-ins",
      },
      {
        src: "/images/projects/screens/gym/login.jpg",
        caption: "Staff Login & Branded Split-Screen Entry",
      },
      {
        src: "/images/projects/screens/gym/plans.png",
        caption: "Plans & Memberships Tier Management",
      },
      {
        src: "/images/projects/screens/gym/invoices.jpg",
        caption: "Invoices, Revenue & Payment Method Filters",
      },
      {
        src: "/images/projects/screens/gym/freeze.png",
        caption: "Membership Freeze Quota Management",
      },
      {
        src: "/images/projects/screens/gym/staff.png",
        caption: "Staff Directory & Role Filters",
      },
    ],
    badge: "Flutter · BLoC · SQFlite",
    tech: ["Flutter", "Dart", "BLoC & Cubit", "SQFlite"],
    highlights: [
      "Register and manage gym members, trainers, and multi-tier subscription packages.",
      "Track daily check-ins automatically with weekly attendance visualization and freeze quota controls.",
      "Smooth reactive UI powered by BLoC & Cubit with reliable offline persistence in SQFlite.",
    ],
  },
  {
    id: "dentora-clinic",
    title: "Dentora — Dental Implant Platform",
    shortDescription:
      "Bilingual (English LTR / Arabic RTL) web platform for dental implant clinics with meeting booking, WhatsApp lead flows, and service breakdowns.",
    fullDescription:
      "A high-converting bilingual Next.js marketing and consultation platform built for dental implant specialists across Egypt and the Gulf, supporting seamless Arabic/English switching, 3D visual storytelling, service breakdowns, and consultation booking.",
    category: "Full-Stack",
    image: "/images/projects/thumb-dentora.jpg",
    gallery: [
      {
        src: "/images/projects/screens/dentora/hero-en.jpg",
        caption: "English Hero — 3D Implant Showcase & Conversion Metrics",
      },
      {
        src: "/images/projects/screens/dentora/hero-ar.jpg",
        caption: "Arabic RTL Hero — Localized Clinic Experience",
      },
      {
        src: "/images/projects/screens/dentora/services.jpg",
        caption: "6-Step Services & Patient Acquisition Pipeline",
      },
      {
        src: "/images/projects/screens/dentora/about.jpg",
        caption: "About Dentora & Core Agency Values",
      },
    ],
    badge: "Next.js · Bilingual RTL/LTR",
    tech: ["Next.js", "React", "TypeScript", "CSS", "i18n RTL/LTR"],
    highlights: [
      "Seamless bidirectional support switching cleanly between English LTR and Arabic RTL layouts.",
      "Structured conversion funnel highlighting WhatsApp booking, Zoom consultations, and campaign KPIs.",
      "Clean, responsive medical aesthetic tailored for high-trust patient acquisition.",
    ],
  },
  {
    id: "stallo-store",
    title: "Stallo — Handmade Resin Store",
    shortDescription:
      "Minimalist e-commerce storefront for handmade resin products with live search, category filters, cart pricing, and 5-stage order tracking.",
    fullDescription:
      "An end-to-end e-commerce web application built for bespoke handmade resin dominoes, chess sets, and decor — featuring instant search and sorting, shopping cart with dynamic shipping totals, and a visual 5-step order fulfillment tracker.",
    category: "Full-Stack",
    image: "/images/projects/thumb-stallo.jpg",
    gallery: [
      {
        src: "/images/projects/screens/stallo/storefront.png",
        caption: "Storefront Catalog with Search, Filters & Sorting",
      },
      {
        src: "/images/projects/screens/stallo/cart.png",
        caption: "Shopping Cart & Live Order Summary",
      },
      {
        src: "/images/projects/screens/stallo/orders.png",
        caption: "5-Stage Order Fulfillment Tracker",
      },
    ],
    badge: "E-Commerce Web App",
    tech: ["Next.js", "React", "TypeScript", "Cart & Checkout", "Order Tracking"],
    highlights: [
      "Catalog browsing with instant search, product category chips, ratings, and featured sorting.",
      "Interactive shopping cart computing item quantities, subtotals, shipping fees, and totals.",
      "Real-time order tracking timeline from Received and In Production through Delivered.",
    ],
  },
  {
    id: "bicycle-sales-powerbi",
    title: "Bicycle Performance & Sales Analytics",
    shortDescription:
      "Multi-year interactive Power BI dashboard analyzing $85.27M+ in bicycle sales trends, profit KPIs, geography, and product mix.",
    fullDescription:
      "An end-to-end Business Intelligence dashboard built from raw Sales.xlsx datasets using Power Query ETL, custom DAX time-intelligence measures, interactive year/country/gender slicers, and a custom dark-themed PowerPoint-backed UI.",
    category: "Data Analysis",
    image: "/images/projects/thumb-bicycle-bi.jpg",
    gallery: [
      {
        src: "/images/projects/screens/bicycle-bi/dashboard.jpg",
        caption: "Interactive Power BI Dashboard ($85.27M Revenue · $32.22M Profit)",
      },
    ],
    badge: "Power BI · DAX",
    tech: ["Power BI", "Power Query", "DAX", "Data Modeling", "Excel"],
    highlights: [
      "Developed a multi-year interactive Power BI dashboard tracking $85.27M revenue, $32.22M profit, and 113K+ units sold.",
      "Structured and cleaned raw historical datasets (Sales.xlsx) via Power Query ETL to eliminate discrepancies.",
      "Formulated custom DAX time-intelligence measures with a tailored dark-themed UI/UX layout and interactive slicers.",
    ],
    githubUrl: "https://github.com/Mostafahh11",
  },
  {
    id: "mediapipe-temple-run",
    title: "MediaPipe Temple Run",
    shortDescription:
      "Real-time computer vision motion controller allowing hands-free Temple Run gameplay using camera pose detection.",
    fullDescription:
      "An interactive AI & Computer Vision project that tracks full-body movements from a live webcam feed via MediaPipe and OpenCV, translating physical gestures into real-time game controls without a keyboard or controller.",
    category: "AI & ML",
    image: "/images/projects/thumb-mediapipe.jpg",
    badge: "Computer Vision",
    tech: ["Python", "MediaPipe", "OpenCV", "Computer Vision"],
    highlights: [
      "Built a real-time motion detection pipeline using MediaPipe to track body landmarks via camera.",
      "Mapped detected gestures and poses to control Temple Run gameplay without a keyboard or controller.",
      "Integrated low-latency OpenCV frame processing for responsive interactive play.",
    ],
  },
];

export const educationTimeline: TimelineItem[] = [
  {
    id: "edu-mti",
    period: "Bachelor's Degree",
    title: "Bachelor of Computer Science",
    organization: "Modern University for Technology & Information (MTI University)",
    location: "Cairo, Egypt",
    description:
      "Focusing on Software Engineering, Mobile & Desktop Development, Artificial Intelligence, Deep Learning, and Data Analysis.",
    tags: [
      "Computer Science",
      "Software Engineering",
      "Artificial Intelligence",
      "Databases",
    ],
  },
];

export const focusTimeline: TimelineItem[] = [
  {
    id: "track-ai",
    period: "Core Focus",
    title: "AI Engineer — Computer Vision & Generative AI / RAG",
    organization: "Applied ML & Backend Integration",
    location: "Python · PyTorch · FastAPI",
    description:
      "Developing deep learning & computer vision systems (Defect Detect, MediaPipe Temple Run) and intelligent Python/FastAPI backends.",
    tags: ["PyTorch", "OpenCV", "MediaPipe", "FastAPI", "GenAI & RAG"],
  },
  {
    id: "track-flutter",
    period: "Core Focus",
    title: "Flutter Mobile & Desktop + Full-Stack Web Developer",
    organization: "Cross-Platform & Web Products",
    location: "Flutter · Next.js · React",
    description:
      "Shipping offline-capable Flutter mobile & Windows desktop apps (Center HUB, GYM-App) as well as bilingual, educational, and e-commerce Next.js web platforms (DR Hassan Saad, Dentora, Stallo).",
    tags: ["Flutter", "BLoC & Cubit", "Next.js", "React", "SQLite"],
  },
  {
    id: "track-data",
    period: "Core Focus",
    title: "Data Analyst & BI Dashboard Developer",
    organization: "ETL, Modeling & Visualization",
    location: "Pandas · Power BI · SQL",
    description:
      "Performing exploratory data analysis with Pandas/NumPy and designing executive Power BI dashboards with Power Query ETL and DAX KPIs.",
    tags: ["Pandas", "Power BI", "DAX", "SQL", "Excel"],
  },
];

export const defaultPortfolioData: PortfolioData = {
  profile,
  pillars,
  skills,
  cvSkillGroups,
  projects,
  educationTimeline,
  focusTimeline,
};
