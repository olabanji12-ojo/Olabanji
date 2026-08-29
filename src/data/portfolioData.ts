export interface SocialLink {
  name: string;
  url: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  role: string;
  tech: string[];
  desc: string;
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  shortDesc: string;
  details: string[];
  techPills: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
}

export const personalInfo = {
  name: "OLABANJI OJO",
  shortName: "Banji",
  role: "Full Stack Engineer & System Architect",
  tagline: "BUILDING HIGH-CAPACITY SCALABLE SYSTEMS & TEACHING THE NEXT GENERATION",
  heroSubtitle: "A FULL-STACK & BACKEND ENGINEER PASSIONATE ABOUT SCALABILITY, ARCHITECTURE, AND EMPOWERING BUILDERS 🚀",
  bio: "I am a Computer Science engineer and technical mentor with a relentless drive for building scalable backends and fluid digital experiences. Guided by the philosophy that continuous capacity-building creates disproportionate leverage, I turn complex business logic into rock-solid software.",
  email: "emmanuelojo291@gmail.com",
  phone: "+234 810 000 0000",
  location: "Lagos / Remote",
  status: "Available for high-impact roles & builds",
  socials: [
    { name: "GitHub", url: "https://github.com/olabanji12-ojo", iconName: "github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/emmanuel-ojo-656406295", iconName: "linkedin" },
    { name: "Twitter/X", url: "https://twitter.com", iconName: "twitter" },
  ]
};

export const marqueeBrands = [
  { name: "BROOKES AUTOMATION", role: "Web & SEO" },
  { name: "RENDA AFRICA", role: "Backend Engineering" },
  { name: "GO / GOLANG", role: "Concurrency & Microservices" },
  { name: "PYTHON / DJANGO", role: "High-Traffic APIs" },
  { name: "REACT / TYPESCRIPT", role: "Fluid Interfaces" },
  { name: "MAKE.COM", role: "AI & Workflow Automations" }
];

export const servicesData: ServiceItem[] = [
  {
    num: "01",
    title: "HIGH-CONVERTING WEB & DIGITAL PLATFORMS",
    shortDesc: "Turn your visitors into paying customers with ultra-fast, modern web experiences designed to convert.",
    details: [
      "Custom websites & web apps built for maximum speed and conversions",
      "Frictionless payment integrations (Paystack, Stripe, auto-invoicing)",
      "Mobile-first responsive design that looks stunning on every screen",
      "Search Engine Optimization (SEO) driving organic leads on autopilot"
    ],
    techPills: ["React & TypeScript", "Tailwind CSS", "Paystack / Stripe", "SEO Growth", "Mobile First"]
  },
  {
    num: "02",
    title: "AUTOMATED BUSINESS WORKFLOWS & AI SYSTEMS",
    shortDesc: "Eliminate manual repetitive work and run your core business operations on autopilot 24/7.",
    details: [
      "Connect CRM, payments, emails & forms into hands-free automatic pipelines",
      "AI-driven instant customer replies so you never lose a hot prospect",
      "Eliminate hours of manual data entry and administrative overhead",
      "Save 15–20+ team hours every week with custom automated systems"
    ],
    techPills: ["Make.com", "AI Automations", "Webhooks", "CRM Sync", "Zapier"]
  },
  {
    num: "03",
    title: "AI-POWERED VIDEO WORKFLOWS & CONTENT AUTOMATION",
    shortDesc: "Scale your brand's presence with automated video creation and multi-channel distribution.",
    details: [
      "Automated pipelines turning raw ideas & data into engaging video content",
      "Systematic batch creation of promotional & educational video assets",
      "Multi-platform syndication (YouTube, Instagram, TikTok, LinkedIn)",
      "Custom video templates & automated caption generation"
    ],
    techPills: ["Video Automation", "Content Pipelines", "AI Scripting", "Multi-Channel Distribution"]
  },
  {
    num: "04",
    title: "BULLETPROOF DIGITAL INFRASTRUCTURE & BACKENDS",
    shortDesc: "Zero-downtime architecture built with Go and Python to handle high traffic and scale effortlessly.",
    details: [
      "Rock-solid backend systems that never crash during high-traffic spikes",
      "Sub-second load times that keep customers engaged and boost sales",
      "Automatic backups, enterprise data security & RBAC protection",
      "Clean API design and database optimization (PostgreSQL, MongoDB)"
    ],
    techPills: ["Golang", "Python / Django", "PostgreSQL", "MongoDB", "High Concurrency"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "study-track",
    num: "01",
    title: "STUDY TRACK",
    category: "Full Stack & EdTech",
    role: "Lead Engineer",
    tech: ["React", "TypeScript", "Go (Golang)", "MongoDB", "Tailwind CSS"],
    desc: "A comprehensive progress tracker for students that visualizes learning milestones. Breaks down courses into structured modules with real-time visual progress analytics.",
    images: ["/studyTrack1.png", "/studyTrack2.png", "/studyTrack3.png"],
    liveUrl: "https://frontend-study-track.vercel.app/",
    githubUrl: "https://github.com/olabanji12-ojo/Frontend-Study-Track"
  },
  {
    id: "queueless",
    num: "02",
    title: "QUEUELESS",
    category: "Full Stack SaaS",
    role: "Full Stack Developer",
    tech: ["React", "TypeScript", "Go", "MongoDB", "Tailwind CSS"],
    desc: "An innovative carwash booking and operational management platform that eliminates queue wait times with worker assignment and live admin dashboard.",
    images: ["/carwash1.png", "/carwash2.png", "/carwash3.png"],
    liveUrl: "http://queueless.online/",
    githubUrl: "https://github.com/olabanji12-ojo/Car_Wash_Frontend"
  },
  {
    id: "bomffa",
    num: "03",
    title: "BOMFFA STORE",
    category: "E-Commerce",
    role: "Full Stack Developer",
    tech: ["React", "Tailwind CSS", "Firebase", "Paystack"],
    desc: "A premium e-commerce shopping experience with instant Paystack checkout, live inventory tracking, cart management, and administrative control.",
    images: ["/bomffa1.png", "/bomffa2.png"],
    liveUrl: "https://bomffa.store/",
    githubUrl: "https://github.com/olabanji12-ojo/ob-s-project"
  },
  {
    id: "automation-ai",
    num: "04",
    title: "INTELLIGENT AUTOMATION",
    category: "Automation & AI",
    role: "Automation Engineer",
    tech: ["Make.com", "AI Integration", "Webhooks", "REST APIs"],
    desc: "Streamlining business operations through high-impact Make.com scenarios, combining AI-driven customer inquiry parsing and automated data routing.",
    images: ["/autimation.png"],
    githubUrl: "https://github.com/olabanji12-ojo"
  },
  {
    id: "job-board",
    num: "05",
    title: "CAREER BRIDGE",
    category: "Backend & Full Stack",
    role: "Backend Engineer",
    tech: ["Python", "Django", "HTMX", "PostgreSQL", "Signals"],
    desc: "A recruitment hub connecting talent with opportunities. Features dynamic HTMX filtering, applicant tracking, and asynchronous email triggers.",
    images: ["/job_board.png"],
    githubUrl: "https://github.com/olabanji12-ojo/Job-Board"
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    quote: "Banji demonstrates rare engineering maturity and backend rigor. His ability to break down complex architectural problems into clean, maintainable systems is remarkable.",
    name: "Patrick Jesam",
    role: "Senior Engineering Lead",
    company: "Renda Africa Mentorship",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t2",
    quote: "Working with Banji at Brookes Automation was a breeze. He delivered web solutions and automated pipelines with speed, attention to detail, and top SEO practices.",
    name: "Brookes Engineering",
    role: "Operations & Development",
    company: "Brookes Automation",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t3",
    quote: "As a tutor, Banji doesn't just give answers—he builds your intuition. He guided our cohort through backend concepts and algorithmic reasoning with extreme clarity.",
    name: "CS Student Cohort",
    role: "Peer & Mentee",
    company: "Osun State University",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t4",
    quote: "His Go and Python backend skills saved us weeks of refactoring. High concurrency, clean schema design, and zero downtime.",
    name: "David Adeleke",
    role: "Lead Product Manager",
    company: "TechNexus Logistics",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t5",
    quote: "The Queueless booking architecture handled peak weekend spikes without breaking a sweat. Outstanding delivery and support.",
    name: "Michael Chen",
    role: "Founder & CEO",
    company: "AutoCare Ops",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "t6",
    quote: "An architect who writes code with extreme discipline. From automated workflows to scalable React apps, Banji executes with precision.",
    name: "Sarah Williams",
    role: "Frontend Team Lead",
    company: "DevScale Studio",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
  }
];
