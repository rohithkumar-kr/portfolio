export interface Project {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  technologies: string[];
  imagePlaceholderText: string;
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ComponentItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  tech: string;
  description: string;
}

export interface TechStackCategory {
  label: string;
  items: string[];
  copies: number;
  duration: number;
  reverse?: boolean;
}

export const portfolioData = {
  name: "Rohith Kumar",
  heroTitleFirst: "ROHITH",
  heroTitleLast: "KUMAR",
  role: {
    bold: "Full-Stack & AI Engineer",
    light: "Web • Android • Machine Learning",
  },
  status: "Open to opportunities & projects",
  bioIntro: [
    { text: "Hey," },
    { text: "I'm" },
    {
      text: "Rohith Kumar.",
      className:
        "font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400",
    },
    { text: "A" },
    { text: "computer" },
    { text: "science" },
    { text: "student" },
    { text: "and" },
    { text: "developer", className: "text-white font-medium" },
    { text: "building" },
    { text: "full-stack" },
    { text: "web," },
    { text: "Android," },
    { text: "and" },
    { text: "AI-driven", className: "text-white font-medium" },
    { text: "applications." },
    { text: "My" },
    { text: "core" },
    { text: "focus" },
    { text: "spans" },
    { text: "Next.js," },
    { text: "TypeScript," },
    { text: "and" },
    { text: "Tailwind CSS", className: "text-white font-medium" },
    { text: "on" },
    { text: "the" },
    { text: "frontend," },
    { text: "Kotlin" },
    { text: "and" },
    { text: "Jetpack Compose", className: "text-white font-medium" },
    { text: "for" },
    { text: "mobile," },
    { text: "and" },
    { text: "Python," },
    { text: "FastAPI,", className: "text-white font-medium" },
    { text: "and" },
    { text: "PostgreSQL", className: "text-white font-medium" },
    { text: "with" },
    { text: "Prisma" },
    { text: "for" },
    { text: "robust" },
    { text: "backend" },
    { text: "services." },
    { text: "I" },
    { text: "enjoy" },
    { text: "tackling" },
    { text: "real-world" },
    { text: "problems" },
    { text: "through" },
    { text: "applied" },
    { text: "machine" },
    { text: "learning,", className: "text-white font-medium" },
    { text: "thoughtful" },
    { text: "user" },
    { text: "interfaces," },
    { text: "and" },
    { text: "clean" },
    { text: "Git-based" },
    { text: "workflows." },
  ],
  stackCategories: [
    {
      label: "Web & Frontend",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Responsive Design",
      ],
      copies: 2,
      duration: 48,
    },
    {
      label: "Mobile & Backend",
      items: [
        "Kotlin",
        "Jetpack Compose",
        "Android SDK",
        "Python",
        "FastAPI",
        "Node.js",
        "PostgreSQL",
        "Prisma ORM",
        "REST APIs",
      ],
      copies: 2,
      duration: 44,
      reverse: true,
    },
    {
      label: "AI & ML",
      items: [
        "Machine Learning",
        "PyTorch",
        "OpenCV",
        "Data Pipelines",
        "Model Evaluation",
        "LLM Integrations",
      ],
      copies: 3,
      duration: 52,
    },
    {
      label: "DevOps & Tooling",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Linux",
        "VS Code",
        "Android Studio",
        "Postman",
        "CI / CD",
      ],
      copies: 3,
      duration: 46,
      reverse: true,
    },
  ] as TechStackCategory[],
  services: [
    {
      id: "01",
      title: "FULL-STACK WEB DEVELOPMENT",
      description:
        "Building responsive, dynamic, and accessible web applications utilizing Next.js, React, TypeScript, and Tailwind CSS with server-rendered efficiency and clean component architectures.",
      capabilities: [
        "Next.js App Router & React component architecture",
        "TypeScript for type safety and maintainable codebases",
        "Tailwind CSS for streamlined responsive styling",
        "Client-side and server-side state coordination",
      ],
    },
    {
      id: "02",
      title: "AI-POWERED APPLICATION DEVELOPMENT",
      description:
        "Integrating machine learning models, intelligent workflows, and document intelligence pipelines into functional end-user applications with automated validation and guardrails.",
      capabilities: [
        "Applied machine learning pipelines using Python",
        "Intelligent document parsing and feature extraction",
        "API integration with AI and LLM inference endpoints",
        "Deterministic validation & evaluation workflows",
      ],
    },
    {
      id: "03",
      title: "ANDROID & MOBILE APPLICATION DEVELOPMENT",
      description:
        "Crafting native Android mobile applications with modern Kotlin, Jetpack Compose, Material 3 design guidelines, coroutines, and structured lifecycle management.",
      capabilities: [
        "Modern Kotlin development with coroutines & flows",
        "Declarative UI development with Jetpack Compose",
        "RESTful API integration and local caching",
        "Architecture patterns following Android recommendations",
      ],
    },
    {
      id: "04",
      title: "BACKEND & API DEVELOPMENT",
      description:
        "Designing scalable RESTful APIs and backend services with Python (FastAPI) and Node.js connected to PostgreSQL databases via Prisma ORM.",
      capabilities: [
        "FastAPI & Node.js REST API architecture",
        "Relational database modeling with PostgreSQL",
        "Prisma ORM schema migrations & query handling",
        "Authentication and secure endpoint protection",
      ],
    },
    {
      id: "05",
      title: "MACHINE LEARNING & MLOPS",
      description:
        "Developing predictive models, automated verification workflows, and computer vision pipelines using PyTorch and OpenCV, with containerized model serving.",
      capabilities: [
        "PyTorch model training & evaluation pipelines",
        "Computer vision preprocessing with OpenCV",
        "Automated certificate verification & anomaly detection",
        "Docker containerization for reproducible model inference",
      ],
    },
    {
      id: "06",
      title: "DEPLOYMENT, CI/CD & AUTOMATION",
      description:
        "Implementing automated workflows, Git version control best practices, containerization with Docker, and CI/CD pipelines with GitHub Actions.",
      capabilities: [
        "Git version control and collaborative branching",
        "Docker containerization for reproducible environments",
        "GitHub Actions automation & automated testing",
        "Deployment to cloud and container platforms",
      ],
    },
  ] as Service[],
  projects: [
    {
      number: "01",
      name: "Kaiken AI",
      subtitle: "AI-Powered Career Intelligence Platform",
      description:
        "An AI-driven career acceleration platform designed to assist job seekers with intelligent resume analysis, automated cover letter drafting, ATS compatibility scoring, and interactive interview preparation. Engineered with Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "Authentication",
      ],
      imagePlaceholderText: "Kaiken AI Dashboard Preview",
      demoUrl: "#",
      repoUrl: "#",
    },
    {
      number: "02",
      name: "CertiGuard",
      subtitle: "Machine Learning & Verification Pipeline",
      description:
        "A machine learning and MLOps system focused on automated certificate verification, anomaly detection, and tamper validation. Features Python-based preprocessing, model inference workflows, FastAPI backend services, and structured verification tracking.",
      technologies: [
        "Python",
        "FastAPI",
        "Machine Learning",
        "PyTorch",
        "PostgreSQL",
        "Docker",
      ],
      imagePlaceholderText: "CertiGuard Verification Pipeline",
      demoUrl: "#",
      repoUrl: "#",
    },
  ] as Project[],
  componentsSection: [
    {
      id: "part-01",
      name: "Portrait Particle Engine",
      tagline: "Dynamic Canvas Silhouette",
      category: "Canvas / Animation",
      tech: "HTML5 Canvas • TypeScript",
      description:
        "Samples image luminance to render hundreds of organic particle nodes with progressive entrance animation and desktop cursor deflection.",
    },
    {
      id: "part-02",
      name: "Theme Inverting Accordion",
      tagline: "Services Capability Showcase",
      category: "UI Component",
      tech: "React • CSS Variables",
      description:
        "Numbered expandable rows with fluid height transitions and active-state color inversion for prominent interactive emphasis.",
    },
    {
      id: "part-03",
      name: "Dual-Direction Ticker Marquee",
      tagline: "Infinite Masked Track",
      category: "Layout / Motion",
      tech: "Pure CSS • Keyframes",
      description:
        "Seamless horizontal loop with gradient edge alpha masking and interactive hover-pause behavior.",
    },
    {
      id: "part-04",
      name: "Scroll-Triggered Reveal Engine",
      tagline: "IntersectionObserver Motion System",
      category: "Interaction / Motion",
      tech: "TypeScript • CSS Transitions",
      description:
        "Decoupled viewport observer with staggered reveals, automatic safety fallbacks, and full prefers-reduced-motion compliance.",
    },
    {
      id: "part-05",
      name: "Glassmorphic Contact Panel",
      tagline: "Translucent Information Stack",
      category: "UI Panel",
      tech: "Tailwind CSS • Backdrop Filter",
      description:
        "High-contrast dark card with subtle multi-layer backdrop blurs, divided data rows, and magnetic hover styling.",
    },
    {
      id: "part-06",
      name: "Reading Progress Navbar",
      tagline: "Fixed Header & Mobile Drawer",
      category: "Navigation",
      tech: "React Hooks • IntersectionObserver",
      description:
        "Sticky navigation bar with live scroll progress indicator, active section tracking, and accessible mobile drawer overlay.",
    },
  ] as ComponentItem[],
  contact: {
    emailPlaceholder: "contact@rohithkumar.dev",
    location: "Bengaluru, India / Remote",
    note: "Feel free to reach out for project collaborations, software engineering roles, or tech discussions.",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
  },
};
